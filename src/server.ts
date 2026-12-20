import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { convertHtmlToMarkdown } from "./lib/markdown";

type ServerEntry = {
  fetch: (
    request: Request,
    env: unknown,
    ctx: unknown,
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) =>
        (m as { default?: ServerEntry }).default ??
        (m as unknown as ServerEntry),
    );
  }
  return serverEntryPromise;
}

function brandedErrorResponse(): Response {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isCatastrophicSsrErrorBody(
  body: string,
  responseStatus: number,
): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} - try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return brandedErrorResponse();
}

const AGENT_LINK_HEADER =
  "</.well-known/agent-skills/index.json>; rel=\"agent-skills\", </.well-known/api-catalog>; rel=\"api-catalog\"";

// Start HSTS at one day; raise to a year once www/https redirects are proven stable.
const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=86400",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  // Report-only until the browser console shows no violations; then rename to Content-Security-Policy
  "Content-Security-Policy-Report-Only": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://app.trysoro.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.trysoro.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self' https://formsubmit.co https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://app.trysoro.com https://*.supabase.co",
    "frame-src https://app.trysoro.com https://www.googletagmanager.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://formsubmit.co",
    "frame-ancestors 'self'",
  ].join("; "),
};

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      // Router answers "/path/" with a 307; search engines need a permanent redirect
      const url = new URL(request.url);
      if (/^\/services\/marketing\/?$/.test(url.pathname)) {
        url.pathname = "/marketing";
        return Response.redirect(url.toString(), 301);
      }
      if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
        url.pathname = url.pathname.replace(/\/+$/, "") || "/";
        return Response.redirect(url.toString(), 301);
      }

      // Visitor country for regional pricing (lib/region.ts)
      if (url.pathname === "/api/geo") {
        const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? null;
        return new Response(JSON.stringify({ country }), {
          headers: { "content-type": "application/json", "cache-control": "private, no-store" },
        });
      }

      const handler = await getServerEntry();
      
      // Determine if this is an agent requesting markdown
      const originalAccept = request.headers.get("accept") || "";
      const isMarkdownRequest = originalAccept.includes("text/markdown");
      
      // If it's a markdown request, we must fool TanStack Start into rendering HTML
      // otherwise it throws a 500 "Only HTML requests are supported here" error.
      let handlerRequest = request;
      if (isMarkdownRequest) {
        handlerRequest = new Request(request.url, request);
        handlerRequest.headers.set("Accept", "text/html, " + originalAccept);
      }

      const response = await handler.fetch(handlerRequest, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);

      // Markdown for Agents feature fallback
      if (
        isMarkdownRequest &&
        normalized.headers.get("content-type")?.includes("text/html") &&
        normalized.status === 200
      ) {
        const html = await normalized.clone().text();
        const markdown = convertHtmlToMarkdown(html);
        return new Response(markdown, {
          status: 200,
          headers: {
            "Content-Type": "text/markdown",
            "X-Markdown-Tokens": markdown.length.toString(),
            "Cache-Control": normalized.headers.get("Cache-Control") || "public, max-age=60",
            "Link": AGENT_LINK_HEADER,
            ...SECURITY_HEADERS,
          }
        });
      }

      const headers = new Headers(normalized.headers);
      headers.set("Link", AGENT_LINK_HEADER);
      for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
        headers.set(name, value);
      }

      return new Response(normalized.body, {
        status: normalized.status,
        statusText: normalized.statusText,
        headers
      });
    } catch (error) {
      console.error(error);
      return brandedErrorResponse();
    }
  },
};

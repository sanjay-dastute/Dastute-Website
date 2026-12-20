import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/marketing")({
  beforeLoad: ({ location }) => {
    throw redirect({ href: "/marketing" + location.searchStr + (location.hash ? "#" + location.hash : ""), statusCode: 301 });
  },
});

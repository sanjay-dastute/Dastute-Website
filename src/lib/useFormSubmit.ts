import { useState } from "react";

const FALLBACK_ERROR =
  "Something went wrong sending your message. Please try again or email us directly at contact@dastute.co.uk.";

export function useFormSubmit() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setErrorMessage(null);

    try {
      const formData = new FormData(form);
      formData.append("_captcha", "false");

      const response = await fetch(
        "https://formsubmit.co/ajax/info@dastute.co.uk",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(Object.fromEntries(formData.entries())),
        },
      );

      // FormSubmit returns HTTP 200 with { success: "false" } for some failures
      const result = await response.json().catch(() => null);
      if (!response.ok || String(result?.success) !== "true") {
        throw new Error(FALLBACK_ERROR);
      }

      setStatus("success");
      form.reset();
      if (form.id === "project-estimator")
        window.dataLayer?.push({ event: "estimator_complete" });
      if (form.id === "audit-request")
        window.dataLayer?.push({ event: "audit_request_complete" });
      window.dataLayer?.push({
        event: "form_submit_success",
        form_id: form.id || form.name || window.location.pathname,
      });
    } catch (error) {
      console.error("Form submission failed:", error);
      setErrorMessage(FALLBACK_ERROR);
      setStatus("error");
      window.dataLayer?.push({
        event: "form_submit_error",
        form_id: window.location.pathname,
      });
    }
  };

  return { status, handleSubmit, setStatus, errorMessage };
}

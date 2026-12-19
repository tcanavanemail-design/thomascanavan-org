export type FormStatus = "idle" | "submitting" | "success" | "error";

export async function submitNetlifyForm(
  form: HTMLFormElement,
): Promise<boolean> {
  // Browser URLSearchParams accepts FormData; TypeScript's DOM lib does not.
  const body = new URLSearchParams(
    new FormData(form) as unknown as URLSearchParams,
  ).toString();
  const response = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  return response.ok;
}

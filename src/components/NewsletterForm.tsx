import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { submitNetlifyForm, type FormStatus } from "../lib/forms";

export function NewsletterForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    try {
      const ok = await submitNetlifyForm(form);
      if (ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <div className="wrap newsletter-inner">
        <div>
          <p className="eyebrow">Newsletter</p>
          <h2 id="newsletter-heading">{profile.newsletter.heading}</h2>
          <p>{profile.newsletter.intro}</p>
        </div>
        <form
          className="stack-form"
          name="newsletter"
          method="POST"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="newsletter" />
          <p className="honeypot">
            <label>
              Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Signing up…" : "Sign up"}
          </button>
          {status === "success" ? (
            <p className="form-status success" role="status">
              {profile.newsletter.success}
            </p>
          ) : null}
          {status === "error" ? (
            <p className="form-status error" role="alert">
              Something went wrong. Please try again in a moment.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

import { ContactForm } from "../components/ContactForm";
import { profile } from "../data/profile";

export function ContactPage() {
  return (
    <section className="section">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">{profile.location}</p>
          <h1>{profile.contact.heading}</h1>
          <p className="lede">{profile.contact.intro}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

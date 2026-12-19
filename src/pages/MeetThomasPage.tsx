import { profile } from "../data/profile";

export function MeetThomasPage() {
  return (
    <section className="section">
      <div className="wrap meet-grid">
        <div>
          <p className="eyebrow">{profile.meet.location}</p>
          <h1>{profile.meet.heading}</h1>
          <p className="lede">{profile.meet.intro}</p>
          {profile.meet.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>Civic roles</h2>
          <ul className="role-list">
            {profile.meet.civicRoles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
        <figure className="meet-photo">
          <picture>
            <source srcSet={profile.portrait.webp} type="image/webp" />
            <img
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={2048}
              height={1365}
            />
          </picture>
        </figure>
      </div>
    </section>
  );
}

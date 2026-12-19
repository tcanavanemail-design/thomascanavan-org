import { Link } from "react-router-dom";
import { homeTestimony, issueCode } from "../data/issues";
import { profile } from "../data/profile";

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Public record</p>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.tagline}</p>
            <p>{profile.heroBio}</p>
            <div className="hero-actions">
              <Link className="button" to="/issues">
                View the public record
              </Link>
              <Link className="button button-secondary" to="/meet-thomas">
                Meet Thomas
              </Link>
            </div>
          </div>
          <figure className="hero-photo">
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

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Testimony</p>
            <h2>Recent testimony</h2>
            <p>{profile.recentTestimonyIntro}</p>
          </div>
          <div className="testimony-grid">
            {homeTestimony.map((issue, index) => (
              <article key={issue.id} className="testimony-card">
                <div className="dossier-meta">
                  <span className="dossier-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="meta-badge">{issue.homeBodyLabel}</span>
                </div>
                <p className="bill-code">{issueCode(issue.title)}</p>
                <h3>{issue.title.replace(" (Includes Testimony)", "")}</h3>
                <p>{issue.homeSummary}</p>
                <div className="issue-links">
                  <Link to={`/issues#${issue.id}`}>Read the full position</Link>
                  {issue.testimonyPdf ? (
                    <a href={issue.testimonyPdf} target="_blank" rel="noreferrer">
                      Testimony PDF
                    </a>
                  ) : null}
                  {issue.youtubeUrl ? (
                    <a href={issue.youtubeUrl} target="_blank" rel="noreferrer">
                      Watch testimony
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap community-grid">
          <div>
            <p className="eyebrow">Community</p>
            <h2>{profile.communityHeading}</h2>
            <p>{profile.communityIntro}</p>
          </div>
          <ul className="role-list">
            {profile.communityRoles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

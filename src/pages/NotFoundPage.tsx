import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>That page is not on this site.</p>
        <Link className="button" to="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}

import { useMemo, useState } from "react";
import { IssueCard } from "../components/IssueCard";
import { issues, legislativeBodies } from "../data/issues";
import { profile } from "../data/profile";

export function IssuesPage() {
  const [bodyId, setBodyId] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return issues.filter((issue) => {
      const matchesBody = bodyId === "all" || issue.bodyId === bodyId;
      if (!matchesBody) return false;
      if (!needle) return true;
      const haystack = [
        issue.title,
        issue.position,
        issue.status,
        issue.summary,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [bodyId, query]);

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">Public record</p>
          <h1>Issues</h1>
          <p>{profile.issuesIntro}</p>
        </div>

        <form className="filters" onSubmit={(event) => event.preventDefault()}>
          <label>
            Legislative or public body
            <select
              value={bodyId}
              onChange={(event) => setBodyId(event.target.value)}
            >
              <option value="all">All bodies</option>
              {legislativeBodies.map((body) => (
                <option key={body.id} value={body.id}>
                  {body.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Keyword search
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search bills, parks, schools…"
            />
          </label>
        </form>

        <p className="results-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </p>

        <div className="issue-list">
          {filtered.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
        {filtered.length === 0 ? (
          <p className="empty-state">No testimony matches that filter.</p>
        ) : null}
      </div>
    </section>
  );
}

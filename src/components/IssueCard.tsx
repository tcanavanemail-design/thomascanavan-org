import { bodyLabel, issueCode, type Issue } from "../data/issues";

type IssueCardProps = {
  issue: Issue;
};

export function IssueCard({ issue }: IssueCardProps) {
  return (
    <article className="issue-card" id={issue.id}>
      <div className="dossier-meta">
        <span className="meta-badge">{bodyLabel(issue.bodyId)}</span>
        <span className="bill-code">{issueCode(issue.title)}</span>
      </div>
      <h3>{issue.title}</h3>
      <p className="position">
        Position: <strong>{issue.position}</strong>
      </p>
      <p className="status">
        <span>Status:</span> {issue.status}
      </p>
      <p>{issue.summary}</p>
      <div className="issue-links">
        {issue.testimonyPdf ? (
          <a href={issue.testimonyPdf} target="_blank" rel="noreferrer">
            Read testimony (PDF)
          </a>
        ) : null}
        {issue.youtubeUrl ? (
          <a href={issue.youtubeUrl} target="_blank" rel="noreferrer">
            {issue.youtubeLabel ?? "Watch testimony"}
          </a>
        ) : null}
      </div>
    </article>
  );
}

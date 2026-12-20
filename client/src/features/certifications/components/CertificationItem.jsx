import { ArrowUpRight } from "lucide-react";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function CertificationItem({ credential }) {
  const { title, issuer, type, issuedAt, verificationUrl, certificateUrl } = credential;
  const action = verificationUrl ? "Verify" : "View certificate";

  return (
    <li className="credential-item">
      <div className="credential-details">
        <h3 className="credential-title">{title}</h3>
        <p>{issuer} · {type}</p>
      </div>
      <time className="credential-date" dateTime={issuedAt}>
        {monthYear.format(new Date(issuedAt))}
      </time>
      <a
        className="credential-link"
        href={verificationUrl || certificateUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${action} for ${title} from ${issuer} (opens in a new tab)`}
      >
        {action}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </li>
  );
}

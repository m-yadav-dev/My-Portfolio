import { certifications } from "../data/certificationsData";
import CertificationItem from "./CertificationItem";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="page-section"
      aria-labelledby="certifications-heading"
      tabIndex={-1}
    >
      <div className="section-intro">
        <p className="section-label mb-3">Training</p>
        <h2 id="certifications-heading" className="section-title">
          Selected Credentials
        </h2>
      </div>
      <ul className="credential-list" role="list">
        {certifications.map((credential) => (
          <CertificationItem key={credential.id} credential={credential} />
        ))}
      </ul>
    </section>
  );
}

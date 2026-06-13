import { HiOutlineBadgeCheck } from "react-icons/hi";
import "./styles/Certifications.css";
import { certifications } from "../data/portfolioData";

const Certifications = () => {
  // Helper to split raw string text (e.g. "Title (Tool/Detail)") into structured title and details
  const parseCertification = (cert: string) => {
    const match = cert.match(/^(.*?)\s*\((.*?)\)$/);
    if (match) {
      return {
        title: match[1],
        details: match[2],
      };
    }
    // Fallback if no parentheses are present
    return {
      title: cert,
      details: cert.includes("WordPress") 
        ? "CMS Platforms" 
        : cert.includes("AI-Powered") 
        ? "AI Tools & Productivity" 
        : "Specialist Certification",
    };
  };

  return (
    <div className="certifications-section" id="certifications">
      <div className="certifications-container section-container">
        <h2>
          Professional <span>Certifications</span>
        </h2>
        <div className="certifications-grid">
          {certifications.map((cert, index) => {
            const parsed = parseCertification(cert);
            return (
              <div className="certification-card" key={index}>
                <div className="cert-card-header">
                  <HiOutlineBadgeCheck className="cert-check-icon" />
                  <span className="cert-verified-label">Verified Specialist</span>
                </div>
                <div className="cert-card-body">
                  <h4 className="cert-title">{parsed.title}</h4>
                  <p className="cert-details">{parsed.details}</p>
                </div>
                <div className="cert-card-border-line"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Certifications;

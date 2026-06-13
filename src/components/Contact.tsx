import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { FaLinkedinIn, FaBehance, FaWhatsapp, FaEnvelope } from "react-icons/fa6";
import "./styles/Contact.css";
import {
  education,
  profile,
  socialLinks,
} from "../data/portfolioData";

const Contact = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case "LinkedIn":
        return <FaLinkedinIn className="contact-icon" />;
      case "Behance":
        return <FaBehance className="contact-icon" />;
      case "Gmail":
        return <FaEnvelope className="contact-icon" />;
      case "WhatsApp":
        return <FaWhatsapp className="contact-icon" />;
      default:
        return null;
    }
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-card">
            <h4>Gmail</h4>
            <a className="contact-primary" href={profile.emailHref} data-cursor="disable">
              {profile.email}
              <MdArrowOutward />
            </a>
            <p className="contact-note">
              {profile.contactNote}
            </p>
          </div>

          <div className="contact-card">
            <h4>Profiles</h4>
            <div className="contact-links">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.name === "Gmail" ? undefined : "_blank"}
                  rel={link.name === "Gmail" ? undefined : "noreferrer"}
                  data-cursor="disable"
                  className="contact-social"
                >
                  <span className="contact-social-left">
                    {getIcon(link.name)}
                    <span>{link.name}</span>
                  </span>
                  <MdArrowOutward />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-card">
            <h4>Education</h4>
            {education.map((item) => (
              <p key={item} className="contact-meta-item">{item}</p>
            ))}
            <h5 className="contact-copy">
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

import "./styles/About.css";
import { profile } from "../data/portfolioData";

const About = () => {
  const aboutParagraphs = Array.isArray(profile.about)
    ? profile.about
    : [profile.about];

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        {aboutParagraphs.map((para, index) => (
          <p key={index} className="para">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
};

export default About;

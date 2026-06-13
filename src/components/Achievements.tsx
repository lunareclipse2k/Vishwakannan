import { FiAward, FiBriefcase, FiTrendingUp, FiCpu } from "react-icons/fi";
import "./styles/Achievements.css";
import { publications } from "../data/portfolioData";

const Achievements = () => {
  // Map raw publications list to rich card configurations with representative icons
  const achievementDetails = [
    {
      title: "Employee of the Year",
      value: "2024 & 2025",
      meta: "eGrove Systems",
      desc: publications[0], // "Employee of the Year — 2024 & 2025 (eGrove Systems)"
      icon: <FiAward className="achievement-icon" />,
    },
    {
      title: "Active Client Accounts",
      value: "66+ Accounts",
      meta: "Creative direction & branding",
      desc: publications[1], // "Designed branding and digital solutions for 66+ active client accounts"
      icon: <FiBriefcase className="achievement-icon" />,
    },
    {
      title: "B2B UX Optimization",
      value: "+25% Satisfaction",
      meta: "-40% usability issues",
      desc: publications[2], // "Improved user satisfaction by 25% and reduced usability issues by 40% through B2B UX redesigns"
      icon: <FiTrendingUp className="achievement-icon" />,
    },
    {
      title: "Scalable Design Systems",
      value: "+50% Efficiency",
      meta: "Creative team workflow boost",
      desc: publications[3], // "Built scalable design systems that improved creative team workflow efficiency by 50%"
      icon: <FiCpu className="achievement-icon" />,
    },
  ];

  return (
    <div className="achievements-section" id="achievements">
      <div className="achievements-container section-container">
        <h2>
          Key <span>Achievements</span>
        </h2>
        <div className="achievements-grid">
          {achievementDetails.map((ach, idx) => (
            <div className="achievement-card" key={idx}>
              <div className="achievement-icon-wrapper">
                {ach.icon}
              </div>
              <div className="achievement-content">
                <span className="achievement-value">{ach.value}</span>
                <h4 className="achievement-title">{ach.title}</h4>
                <p className="achievement-desc">{ach.desc}</p>
              </div>
              <div className="achievement-card-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievements;

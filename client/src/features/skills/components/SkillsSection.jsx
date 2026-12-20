

import { techStack } from "../data/techStackData.jsx";
import CategoryCard from "./CategoryCard.jsx";

const SkillsSection = () => {
  const categories = Object.keys(techStack);

  return (
    <section
      id="skills"
      tabIndex="-1"
      className="page-section"
      aria-labelledby="skills-heading"
    >
      {/* Section header */}
      <div className="section-intro">
        <p className="section-label mb-3">
          Capabilities
        </p>
        <h2
          id="skills-heading"
          className="section-title"
        >
          Tech Stack & Expertise
        </h2>
        <p className="section-summary">
          Production tools I use to ship full-stack applications and intelligent automation workflows.
        </p>
      </div>

      {/* Category cards */}
      <div className="card-grid">
        {categories.map((key, index) => (
          <CategoryCard
            key={key}
            categoryKey={key}
            skills={techStack[key]}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}


export default SkillsSection

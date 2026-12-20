import { Aperture, Radio } from "lucide-react";
import { experiences } from "../data/content";
import Skills from "./Skills";

const roleIcons = [Aperture, Radio];

const Experience = () => (
  <section className="experience-section" id="experience" aria-labelledby="experience-title">
    <div className="shell experience-grid">
      <div className="experience-intro">
        <p className="eyebrow"><span className="accent-line" /> Professional experience</p>
        <h2 id="experience-title">From the shoot<br className="desktop-break" /> to the <em>live feed.</em></h2>
        <Skills />
      </div>

      <div className="roles">
        {experiences.map(({ title, team, description }, index) => {
          const Icon = roleIcons[index];
          return (
            <article className="role" key={title}>
              <Icon className="role-icon" size={23} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="eyebrow">{team}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Experience;
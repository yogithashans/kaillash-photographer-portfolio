import { skills } from "../data/content";

const Skills = () => (
  <ul className="skills" aria-label="Creative and technical skills">
    {skills.map((skill) => <li key={skill}>{skill}</li>)}
  </ul>
);

export default Skills;
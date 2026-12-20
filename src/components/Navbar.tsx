import { Aperture, ArrowUpRight } from "lucide-react";
import { profile } from "../data/content";

const Navbar = () => (
  <header className="site-header" id="top">
    <nav className="shell site-nav" aria-label="Main navigation">
      <a className="wordmark" href="#top">
        <span className="brand-icon"><Aperture size={19} strokeWidth={1.6} aria-hidden="true" /></span>
        <span>{profile.name}</span>
      </a>
      <div className="nav-links">
        <a href="#work">Selected work</a>
        <a href="#experience">Experience</a>
      </div>
      <a className="button button-outline nav-contact" href="#contact">
        Get in touch <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </nav>
  </header>
);

export default Navbar;

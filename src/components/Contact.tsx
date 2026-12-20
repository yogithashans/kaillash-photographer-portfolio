import { ArrowUp, ArrowUpRight, Aperture, Mail, Phone } from "lucide-react";
import { profile } from "../data/content";

const Contact = () => (
  <section className="shell contact-section" id="contact" aria-labelledby="contact-title">
    <div className="contact-grid">
      <div>
        <p className="eyebrow"><span className="accent-line" /> Contact</p>
        <h2 id="contact-title">Let’s work <em>together.</em></h2>
        <p className="contact-intro">
          I’m interested in working with wedding studios, photography teams, film crews and sports broadcasting or digital media teams.
        </p>
      </div>

      <address className="contact-links">
        <a href={`mailto:${profile.email}`}>
          <Mail size={19} strokeWidth={1.6} aria-hidden="true" />
          <span>{profile.email}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a href={profile.phoneHref}>
          <Phone size={19} strokeWidth={1.6} aria-hidden="true" />
          <span>{profile.phone}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        {profile.portfolioUrl && (
          <a href={profile.portfolioUrl}>
            <Aperture size={19} strokeWidth={1.6} aria-hidden="true" />
            <span>View portfolio</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </address>
    </div>
    <footer className="site-footer">
      <span>{profile.name} <span className="footer-divider">/</span> {profile.location}</span>
      <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </footer>
  </section>
);

export default Contact;
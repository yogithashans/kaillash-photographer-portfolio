import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "../data/content";

const Hero = () => (
  <section className="shell hero" aria-labelledby="hero-title">
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="eyebrow"><span className="accent-line" /> Photography / Film</p>
        <h1 id="hero-title">Kailash <em>Moorthy</em></h1>
        <p className="hero-role">Photographer, Videographer &amp; Live Video Switcher</p>
        <p className="hero-description">
          I photograph weddings and portraits, shoot short films, and cover live sports from behind the camera and at the switcher.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            View selected work <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href="#contact">
            Work with me <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <figure className="hero-visual">
        <img
          src={profile.heroImage}
          srcSet={`${profile.heroImageSmall} 650w, ${profile.heroImage} 1200w`}
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1050px) 50vw, (max-width: 1432px) 54vw, 725px"
          alt="A couple in white embracing in a green forest"
          width={1200}
          height={1800}
          fetchPriority="high"
        />
        <figcaption>Couple portrait <span aria-hidden="true">/</span> Natural light</figcaption>
      </figure>
    </div>

    <div className="hero-meta">
      <p className="meta-experience">
        <strong>{profile.yearsOfExperience}</strong>
        <span>Years of photography experience</span>
      </p>
      <p className="meta-location">
        <MapPin size={17} strokeWidth={1.7} aria-hidden="true" />
        {profile.location}
      </p>
    </div>
  </section>
);

export default Hero;

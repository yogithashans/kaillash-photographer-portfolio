import { ArrowUpRight } from "lucide-react";

// Round sticker with text circling an arrow; takes the visitor to the contact form
const SpinBadge = () => (
  <a
    href="#contact"
    aria-label="Get in touch"
    className="group absolute bottom-3 right-3 flex h-24 w-24 items-center justify-center rounded-full bg-lime text-ink shadow-lg transition hover:scale-110"
  >
    <svg aria-hidden viewBox="0 0 100 100" className="spin absolute inset-0 h-full w-full">
      <path id="badge-ring" fill="none" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
      <text className="fill-current font-display text-[10.5px] font-bold uppercase">
        <textPath href="#badge-ring" textLength="230">
          React • React Native • Hire me •
        </textPath>
      </text>
    </svg>
    <ArrowUpRight size={28} className="transition-transform group-hover:rotate-45" />
  </a>
);

export default SpinBadge;

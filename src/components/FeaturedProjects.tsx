import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { galleryCategories, photographs } from "../data/content";

type GalleryCategory = typeof galleryCategories[number];

const FeaturedProjects = () => {
  const [category, setCategory] = useState<GalleryCategory>("All work");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const visiblePhotos = category === "All work"
    ? photographs
    : photographs.filter((photo) => photo.category === category);
  const activePhoto = activeIndex === null ? null : visiblePhotos[activeIndex];

  const openPhoto = (index: number) => {
    viewer.current?.showModal();
    setActiveIndex(index);
  };

  const stepPhoto = (direction: number) => {
    setActiveIndex((index) => index === null
      ? null
      : (index + direction + visiblePhotos.length) % visiblePhotos.length);
  };

  return (
    <section className="shell work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected <em>work.</em></h2>
        <div className="work-filters" role="group" aria-label="Filter photography">
          {galleryCategories.map((option) => (
            <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className={category === "All work" ? "work-grid work-grid-editorial" : "work-grid"}>
        {photographs.map((photo) => (
          <figure className="work-card" key={photo.image} hidden={!visiblePhotos.includes(photo)}>
            <button
              className={photo.height > photo.width ? "work-photo work-photo-vertical" : "work-photo"}
              type="button"
              onClick={() => openPhoto(visiblePhotos.indexOf(photo))}
              aria-label={`Enlarge ${photo.title}`}
            >
              <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} style={{ objectPosition: photo.position }} loading="lazy" decoding="async" />
              <span className="photo-expand"><Maximize2 size={17} strokeWidth={1.75} aria-hidden="true" /></span>
            </button>
            <figcaption className="work-copy">
              <h3>{photo.title}</h3>
              <p>{photo.category}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        className="photo-viewer"
        ref={viewer}
        aria-label="Photography viewer"
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <button className="viewer-close" type="button" aria-label="Close photo" onClick={() => viewer.current?.close()}>
          <X size={23} aria-hidden="true" />
        </button>
        {activePhoto && (
          <figure>
            <img src={activePhoto.image} alt={activePhoto.alt} width={activePhoto.width} height={activePhoto.height} />
            <figcaption className="viewer-caption">
              <button type="button" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <div aria-live="polite">
                <p>{activePhoto.title}</p>
                <span>{(activeIndex ?? 0) + 1} / {visiblePhotos.length}</span>
              </div>
              <button type="button" aria-label="Next photo" onClick={() => stepPhoto(1)}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
};

export default FeaturedProjects;

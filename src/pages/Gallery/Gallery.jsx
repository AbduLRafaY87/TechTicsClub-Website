import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./Gallery.css";

/* -------------------------------------------------------------------------- */
/*  DATA – replace image URLs with files from /public (e.g. "/gallery/1.jpg") */
/* -------------------------------------------------------------------------- */

const INSTAGRAM_URL = "https://www.instagram.com/techticsclub"; // update to your real handle

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const PHOTO_FILTERS = ["All", "Events", "Competitions", "Workshops", "Projects", "Team"];

/* ratio = width / height; varies the masonry rhythm */
const PHOTOS = [
  { id: "p1", cat: "Events", title: "RoboFest 2024 Opening Ceremony", ratio: 1.5, src: u("photo-1581092160607-ee22621dd758") },
  { id: "p2", cat: "Competitions", title: "Sumo Bot Competition Finals", ratio: 0.8, src: u("photo-1581092335397-9583eb92d232") },
  { id: "p3", cat: "Workshops", title: "AI in Robotics Workshop", ratio: 1.3, src: u("photo-1581091226825-a6a2a5aee158") },
  { id: "p4", cat: "Projects", title: "Autonomous Rescue Robot Project", ratio: 1.5, src: u("photo-1581092918056-0c4c3acd3789") },
  { id: "p5", cat: "Team", title: "TechTics Team Planning Session", ratio: 0.75, src: u("photo-1522202176988-66273c2fd55f") },
  { id: "p6", cat: "Events", title: "Tech Talk: Future of Robotics", ratio: 1.4, src: u("photo-1573164713988-8665fc963095") },
  { id: "p7", cat: "Competitions", title: "Drone Racing Championship", ratio: 1.0, src: u("photo-1581092335397-9583eb92d232") },
  { id: "p8", cat: "Workshops", title: "Python for Robotics Workshop", ratio: 1.5, src: u("photo-1581092160607-ee22621dd758") },
  { id: "p9", cat: "Projects", title: "Smart Home Automation Project", ratio: 0.8, src: u("photo-1581092335397-9583eb92d232") },
];

const VIDEOS = [
  { id: "v1", title: "RoboFest 2024 Highlights", date: "April 20, 2024", duration: "4:12", youtubeId: "", thumb: u("photo-1581092335397-9583eb92d232", 800) },
  { id: "v2", title: "AI in Robotics Workshop", date: "March 15, 2024", duration: "18:40", youtubeId: "", thumb: u("photo-1581092160607-ee22621dd758", 800) },
  { id: "v3", title: "Autonomous Drone Project Demo", date: "February 28, 2024", duration: "6:05", youtubeId: "", thumb: u("photo-1581092335397-9583eb92d232", 800) },
  { id: "v4", title: "National Robotics Competition Recap", date: "January 20, 2024", duration: "9:31", youtubeId: "", thumb: u("photo-1581092918056-0c4c3acd3789", 800) },
  { id: "v5", title: "Interview with Robotics Expert", date: "December 15, 2023", duration: "22:10", youtubeId: "", thumb: u("photo-1581092335397-9583eb92d232", 800) },
  { id: "v6", title: "Getting Started with Arduino: Tutorial", date: "November 10, 2023", duration: "14:48", youtubeId: "", thumb: u("photo-1581092160607-ee22621dd758", 800) },
];

const INSTA = [
  { id: "i1", likes: 245, src: u("photo-1581092335397-9583eb92d232", 600) },
  { id: "i2", likes: 189, src: u("photo-1581092160607-ee22621dd758", 600) },
  { id: "i3", likes: 312, src: u("photo-1581092918056-0c4c3acd3789", 600) },
  { id: "i4", likes: 278, src: u("photo-1522202176988-66273c2fd55f", 600) },
  { id: "i5", likes: 156, src: u("photo-1573164713988-8665fc963095", 600) },
  { id: "i6", likes: 203, src: u("photo-1581092335397-9583eb92d232", 600) },
  { id: "i7", likes: 167, src: u("photo-1581092160607-ee22621dd758", 600) },
  { id: "i8", likes: 289, src: u("photo-1581092918056-0c4c3acd3789", 600) },
];

/* -------------------------------------------------------------------------- */
/*  Icons + helpers                                                           */
/* -------------------------------------------------------------------------- */

const I = {
  play: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  prev: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  expand: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="currentColor" />
    </svg>
  ),
  insta: (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  ),
};

/** <img> that falls back to a gradient if the URL fails. */
function Img({ src, alt = "", ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="gal-fallback" role="img" aria-label={alt} />;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} {...rest} />;
}

/** Shared modal behaviour: Esc to close, scroll lock, focus the close button. */
function useModal(open, onClose, extraKeys) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      extraKeys?.(e);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, extraKeys]);
  return closeRef;
}

/* -------------------------------------------------------------------------- */
/*  Lightbox + video modal                                                    */
/* -------------------------------------------------------------------------- */

function Lightbox({ photos, index, onClose, onChange }) {
  const open = index !== null;
  const go = useCallback(
    (dir) => onChange((index + dir + photos.length) % photos.length),
    [index, photos.length, onChange]
  );
  const onKeys = useCallback(
    (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    },
    [go]
  );
  const closeRef = useModal(open, onClose, onKeys);
  if (!open) return null;
  const p = photos[index];

  return (
    <div className="gal-modal" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button ref={closeRef} className="gal-modal__close" onClick={onClose} aria-label="Close viewer">
        {I.close}
      </button>
      <button
        className="gal-modal__nav gal-modal__nav--prev"
        onClick={(e) => { e.stopPropagation(); go(-1); }}
        aria-label="Previous photo"
      >
        {I.prev}
      </button>
      <figure className="gal-lightbox" onClick={(e) => e.stopPropagation()}>
        <Img key={p.id} src={p.src.replace("w=900", "w=1600")} alt={p.title} />
        <figcaption>
          <strong>{p.title}</strong>
          <span>
            {p.cat} · {index + 1} of {photos.length}
          </span>
        </figcaption>
      </figure>
      <button
        className="gal-modal__nav gal-modal__nav--next"
        onClick={(e) => { e.stopPropagation(); go(1); }}
        aria-label="Next photo"
      >
        {I.next}
      </button>
    </div>
  );
}

function VideoModal({ video, onClose }) {
  const closeRef = useModal(!!video, onClose);
  if (!video) return null;
  return (
    <div className="gal-modal" role="dialog" aria-modal="true" aria-label={video.title} onClick={onClose}>
      <button ref={closeRef} className="gal-modal__close" onClick={onClose} aria-label="Close video">
        {I.close}
      </button>
      <div className="gal-video" onClick={(e) => e.stopPropagation()}>
        <div className="gal-video__frame">
          {video.youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="gal-video__empty">
              <Img src={video.thumb} alt="" />
              <p>
                Video coming soon. Add a <code>youtubeId</code> to this item to play it here.
              </p>
            </div>
          )}
        </div>
        <div className="gal-video__info">
          <strong>{video.title}</strong>
          <span>{video.date}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [video, setVideo] = useState(null);

  const photos = useMemo(
    () => (filter === "All" ? PHOTOS : PHOTOS.filter((p) => p.cat === filter)),
    [filter]
  );
  const counts = useMemo(() => {
    const c = { All: PHOTOS.length };
    PHOTOS.forEach((p) => (c[p.cat] = (c[p.cat] || 0) + 1));
    return c;
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const closeVideo = useCallback(() => setVideo(null), []);

  return (
    <main className="gal">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="gal-hero">
        <div className="gal-hero__mosaic" aria-hidden="true">
          {PHOTOS.slice(0, 4).map((p) => (
            <div key={p.id}>
              <Img src={p.src} />
            </div>
          ))}
        </div>
        <div className="gal-hero__shade" aria-hidden="true" />
        <div className="gal-container gal-hero__inner">
          <h1>Our Gallery</h1>
          <p>
            Explore our collection of photos and videos showcasing TechTics Club events, projects,
            competitions, and achievements.
          </p>
          <dl className="gal-stats">
            <div>
              <dt>Photos</dt>
              <dd>{PHOTOS.length}</dd>
            </div>
            <div>
              <dt>Videos</dt>
              <dd>{VIDEOS.length}</dd>
            </div>
            <div>
              <dt>Categories</dt>
              <dd>{PHOTO_FILTERS.length - 1}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="gal-container">
        {/* --------------------------- PHOTO GALLERY ------------------------ */}
        <section className="gal-section" aria-labelledby="gal-photos">
          <header className="gal-head">
            <h2 id="gal-photos">Photo gallery</h2>
            <p>Click any photo to view it full size.</p>
          </header>

          <div className="gal-filters" role="group" aria-label="Filter photos by category">
            {PHOTO_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`gal-filter ${filter === f ? "is-active" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
                <span>{counts[f] || 0}</span>
              </button>
            ))}
          </div>

          {photos.length === 0 ? (
            <p className="gal-empty" role="status">
              No photos in this category yet. Check back soon.
            </p>
          ) : (
            <div className="gal-masonry">
              {photos.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  className="gal-photo"
                  style={{ aspectRatio: p.ratio }}
                  onClick={() => setLightbox(i)}
                  aria-label={`Open photo: ${p.title}`}
                >
                  <Img src={p.src} alt={p.title} />
                  <span className="gal-photo__overlay">
                    <span className="gal-photo__cat">{p.cat}</span>
                    <span className="gal-photo__title">{p.title}</span>
                    <span className="gal-photo__expand">{I.expand}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* --------------------------- VIDEO GALLERY -------------------------- */}
      <section className="gal-videos" aria-labelledby="gal-videos">
        <div className="gal-container">
          <header className="gal-head gal-head--light">
            <h2 id="gal-videos">Video gallery</h2>
            <p>Recaps, tutorials and talks from the club.</p>
          </header>

          <div className="gal-videos__grid">
            {VIDEOS.map((v, i) => (
              <button
                key={v.id}
                type="button"
                className={`gal-vcard ${i === 0 ? "gal-vcard--lead" : ""}`}
                onClick={() => setVideo(v)}
                aria-label={`Play video: ${v.title}`}
              >
                <span className="gal-vcard__thumb">
                  <Img src={v.thumb} alt="" />
                  <span className="gal-vcard__play">{I.play}</span>
                  <span className="gal-vcard__time">{v.duration}</span>
                </span>
                <span className="gal-vcard__info">
                  <strong>{v.title}</strong>
                  <small>{v.date}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="gal-container">
        {/* ---------------------------- INSTAGRAM --------------------------- */}
        <section className="gal-section" aria-labelledby="gal-insta">
          <header className="gal-head">
            <h2 id="gal-insta">Instagram Feed</h2>
            <p>Behind-the-scenes moments from our latest posts.</p>
          </header>

          <ul className="gal-insta">
            {INSTA.map((p) => (
              <li key={p.id}>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="View this post on Instagram">
                  <Img src={p.src} />
                  <span className="gal-insta__hover">
                    {I.heart} {p.likes}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="gal-insta__cta">
            <a className="gal-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              {I.insta}
              Follow us on Instagram
            </a>
          </div>
        </section>

        <section className="gal-section" aria-labelledby="gal-share">
          <header className="gal-head">
            <h2 id="gal-share">Share Your Photos With Us</h2>
            <p>
              Have photos or videos from our events or projects? Submit them to be featured in our
              gallery!
            </p>
          </header>
          <div className="gal-insta__cta">
            <a className="gal-btn" href="mailto:info@techticsclub.com?subject=Photos%20for%20the%20gallery">
              Submit Your Photos
            </a>
          </div>
        </section>
      </div>

      <Lightbox photos={photos} index={lightbox} onClose={closeLightbox} onChange={setLightbox} />
      <VideoModal video={video} onClose={closeVideo} />
    </main>
  );
}
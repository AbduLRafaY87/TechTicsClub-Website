import { useEffect, useRef, useState } from "react";
import "./RoboFest.css";

/* ------------------------------------------------------------------ */
/*  EDIT HERE: all page content lives in these constants               */
/* ------------------------------------------------------------------ */

const REGISTER_URL = "https://techticsclub.com"; // <- your registration / website link

const STATS = [
  { value: 4, suffix: "", label: "Categories" },
  { value: 30, suffix: "+", label: "Schools" },
  { value: 500, suffix: "+", label: "Young innovators" },
  { value: 1, suffix: "", label: "Epic event day" },
];

const CATEGORIES = [
  {
    key: "robotics",
    title: "Robotics",
    text: "Robots compete on tracks, controlled by students to demonstrate precision, strategy, and success.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="17" width="30" height="21" rx="6" />
        <path d="M24 17v-6" />
        <circle cx="24" cy="9" r="2.4" />
        <circle cx="18" cy="27" r="2.6" />
        <circle cx="30" cy="27" r="2.6" />
        <path d="M18 33h12M5 25v6M43 25v6" />
      </svg>
    ),
  },
  {
    key: "programming",
    title: "Programming",
    text: "A space where young minds showcase their coding power through logic, creativity, and problem-solving challenges.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 14 7 24l10 10M31 14l10 10-10 10M27 10l-6 28" />
      </svg>
    ),
  },
  {
    key: "steam",
    title: "STEAM",
    text: "For students who believe in creating change with innovations across science, technology, engineering, arts, and mathematics.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 6h10M21 6v12L10 38a3 3 0 0 0 2.7 4.4h22.6A3 3 0 0 0 38 38L27 18V6" />
        <path d="M14.5 31h19" />
        <circle cx="21" cy="36" r="1.2" />
        <circle cx="28" cy="35" r="1.2" />
      </svg>
    ),
  },
  {
    key: "egaming",
    title: "E-Gaming",
    text: "A platform for competitive gamers to showcase skills, teamwork, strategy, and performance.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 15h20a9 9 0 0 1 8.7 6.7l2 8A5.4 5.4 0 0 1 39 36.5c-2 0-3.300-1-4.500-2.500L32 31H16l-2.500 3C12.300 35.500 11 36.500 9 36.500a5.400 5.400 0 0 1-5.700-6.800l2-8A9 9 0 0 1 14 15Z" />
        <path d="M15 21v6M12 24h6" />
        <circle cx="31" cy="22.500" r="1.200" />
        <circle cx="35" cy="26" r="1.200" />
      </svg>
    ),
  },
];

const TIMELINE = [
  { title: "Registration Opens", date: "Date TBA", text: "Team registration begins for all categories." },
  { title: "Registration Closes", date: "Date TBA", text: "Last date to register your team." },
  { title: "Pre-Event Briefing / Workshop", date: "Date TBA", text: "A guidance session to help participants prepare and understand the rules." },
  { title: "Main Event Day", date: "Date TBA", text: "Competitions, showcases, and celebrations take place." },
  { title: "Awards & Closing", date: "Date TBA", text: "Winners are announced and awards are presented." },
];

/*  Logos load from /public/robofest/<folder>/<slug>.png
    If a file is missing, the name shows as a clean text badge instead. */
const SPONSORS = ["Indigo", "Plato's Planet", "Airo", "SSFH", "UHU", "Climate Action Center", "Tapmad"];
const COLLABORATORS = ["Arcanum", "Codebots", "Zencode", "Align Technical"];
const SCHOOLS = [
  "Nixor College",
  "STEP Schools",
  "The Intellect School",
  "School System",
  "Fair Academy",
  "HSAR Foundation",
  "Discovery Centre",
  "Blossomhome",
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`rf-reveal ${shown ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Counter({ to, suffix = "" }) {
  const [ref, shown] = useReveal();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!shown) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(to);
      return;
    }
    let raf;
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function LogoTile({ name, folder }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="rf-logo" title={name}>
      {failed ? (
        <span className="rf-logo__text">{name}</span>
      ) : (
        <img
          src={`/robofest/${folder}/${slug(name)}.png`}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function SectionHead({ eyebrow, title, subtitle, center }) {
  return (
    <Reveal className={`rf-head ${center ? "rf-head--center" : ""}`}>
      {eyebrow && <span className="rf-eyebrow">{eyebrow}</span>}
      <h2 className="rf-title">{title}</h2>
      {subtitle && <p className="rf-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Robofest() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <main className="rf-page">
      {/* HERO */}
      <section className="rf-hero">
        <div className="rf-hero__glow rf-hero__glow--a" />
        <div className="rf-hero__glow rf-hero__glow--b" />
        <div className="rf-hero__grid" />
        <div className="rf-container rf-hero__inner">
          <div className="rf-hero__copy">
            <span className="rf-pill">
              <i /> A TechTics Club signature event
            </span>
            <h1>
              Where young minds <span className="rf-grad">build, code &amp; compete.</span>
            </h1>
            <p>
              RoboFest is a competition and learning experience where students explore innovation,
              teamwork, and emerging technologies through hands-on challenges.
            </p>
            <div className="rf-hero__cta">
              <a className="rf-btn rf-btn--primary" href={REGISTER_URL} target="_blank" rel="noreferrer">
                Register your team
              </a>
              <a className="rf-btn rf-btn--ghost" href="#rf-categories">
                Explore categories
              </a>
            </div>
          </div>

          <div className="rf-hero__brand">
            {logoFailed ? (
              <div className="rf-wordmark">
                <span>ROBO</span>FEST
              </div>
            ) : (
              <img
                src="/robofest/robofest-logo.png"
                alt="RoboFest"
                onError={() => setLogoFailed(true)}
              />
            )}
          </div>
        </div>

        <div className="rf-container">
          <ul className="rf-stats">
            {STATS.map((s) => (
              <li key={s.label}>
                <strong>
                  <Counter to={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section className="rf-section" id="rf-about">
        <div className="rf-container rf-about">
          <Reveal className="rf-about__text">
            <span className="rf-eyebrow">About</span>
            <h2 className="rf-title">About RoboFest</h2>
            <p>
              RoboFest is TechTics&rsquo; signature event: a competition and learning experience
              where students explore innovation, teamwork, and emerging technologies through
              hands-on challenges and creative problem-solving.
            </p>
            <p>
              Participants compete across multiple categories designed to build confidence,
              technical skills, and future-ready thinking. It is a platform where young minds
              learn, create, and celebrate their achievements.
            </p>
            <ul className="rf-checks">
              <li>Hands-on, team-based challenges</li>
              <li>Multiple categories for every interest</li>
              <li>Workshops and mentoring before the big day</li>
            </ul>
          </Reveal>

          <Reveal className="rf-about__media" delay={120}>
            {heroImgFailed ? (
              <div className="rf-about__placeholder">RoboFest</div>
            ) : (
              <img
                src="/robofest/about.jpg"
                alt="Students collaborating at RoboFest"
                loading="lazy"
                onError={() => setHeroImgFailed(true)}
              />
            )}
            <span className="rf-about__badge">Learn · Create · Compete</span>
          </Reveal>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="rf-section rf-section--tint" id="rf-categories">
        <div className="rf-container">
          <SectionHead
            center
            eyebrow="Compete"
            title="RoboFest Categories"
            subtitle="Four arenas, one stage. Pick the challenge that fits your team."
          />
          <div className="rf-cards">
            {CATEGORIES.map((c, i) => (
              <Reveal as="article" key={c.key} delay={i * 80} className={`rf-card rf-card--${c.key}`}>
                <div className="rf-card__icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="rf-section" id="rf-timeline">
        <div className="rf-container">
          <SectionHead center eyebrow="Roadmap" title="Event Timeline" subtitle="Key milestones from registration to the awards." />
          <ol className="rf-timeline">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 70} className="rf-tl">
                <span className="rf-tl__dot">{i + 1}</span>
                <div className="rf-tl__card">
                  <span className="rf-tl__date">{t.date}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* SPONSORS + COLLABORATORS */}
      <section className="rf-section rf-section--tint">
        <div className="rf-container">
          <SectionHead center eyebrow="Backed by" title="Sponsors" />
          <Reveal className="rf-logos">
            {SPONSORS.map((n) => (
              <LogoTile key={n} name={n} folder="sponsors" />
            ))}
          </Reveal>

          <div className="rf-gap" />

          <SectionHead center eyebrow="Together with" title="Collaborators" />
          <Reveal className="rf-logos">
            {COLLABORATORS.map((n) => (
              <LogoTile key={n} name={n} folder="collaborators" />
            ))}
          </Reveal>
        </div>
      </section>

      {/* SCHOOLS */}
      <section className="rf-section">
        <div className="rf-container">
          <SectionHead
            center
            eyebrow="Community"
            title="School Participation"
            subtitle="Schools across Karachi bringing their brightest teams."
          />
          <Reveal className="rf-logos rf-logos--schools">
            {SCHOOLS.map((n) => (
              <LogoTile key={n} name={n} folder="schools" />
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="rf-section rf-section--cta">
        <div className="rf-container">
          <Reveal className="rf-cta">
            <div className="rf-cta__glow" />
            <h2>Ready to participate in RoboFest?</h2>
            <p>
              Join a community where creativity meets competition. Register your team, take the
              stage to learn, compete, and showcase your best.
            </p>
            <a className="rf-btn rf-btn--light" href={REGISTER_URL} target="_blank" rel="noreferrer">
              Visit our website
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
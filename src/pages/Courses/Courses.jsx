import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./Courses.css";

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/*  Ratings and descriptions were read from your screenshot – double-check.   */
/*  Swap `image` for files in /public (e.g. "/courses/scratch.jpg").          */
/* -------------------------------------------------------------------------- */

const u = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = ["All Courses", "Programming", "Robotics", "AI & Machine Learning", "IoT", "Electronics", "Design"];
const MODES = ["Any format", "Online", "In Person"];

/* hue per category: used for the card accent and the image fallback */
const HUE = {
  Programming: "#6c4cf1",
  Robotics: "#e4572e",
  "AI & Machine Learning": "#0e9f7e",
  IoT: "#0b7fab",
  Electronics: "#d99a06",
  Design: "#d6409f",
};

const LEVELS = [
  {
    id: "g3-4",
    title: "Grade 3–4",
    subtitle: "Introduction to Coding",
    courses: [
      { id: "tinkercad", title: "TinkerCad", cat: "Design", modes: ["Online", "In Person"], rating: 4.5, desc: "Learn 3D modeling and design, creating interactive and functional models.", image: u("photo-1581092918056-0c4c3acd3789") },
      { id: "scratch-a", title: "Scratch Programming", cat: "Programming", modes: ["Online", "In Person"], rating: 4.9, desc: "Develop problem-solving skills, create interactive stories, games, and animations.", image: u("photo-1633356122102-3fe601e05bd2") },
    ],
  },
  {
    id: "g5-8",
    title: "Grade 5–8",
    subtitle: "Building Foundations",
    courses: [
      { id: "scratch-b", title: "Scratch Programming", cat: "Programming", modes: ["Online", "In Person"], rating: 4.7, desc: "Enhance programming skills, create complex projects, and learn advanced concepts.", image: u("photo-1633356122544-f134324a6cee") },
      { id: "appinventor", title: "MIT App Inventor", cat: "Programming", modes: ["Online", "In Person"], rating: 4.2, desc: "Develop mobile apps, learn programming concepts, and create interactive applications.", image: u("photo-1551650975-87deedd944c3") },
      { id: "lego", title: "Lego Robotics", cat: "Robotics", modes: ["In Person"], rating: 4.9, desc: "Combine coding with robotics and engineering, building and programming Lego robots.", image: u("photo-1566140967404-b8b3932483f5") },
    ],
  },
  {
    id: "g7-8",
    title: "Grade 7–8",
    subtitle: "Advanced Coding",
    courses: [
      { id: "cpp", title: "C++ Programming", cat: "Programming", modes: ["Online", "In Person"], rating: 4.1, desc: "Learn object-oriented programming, computer science fundamentals, and problem-solving.", image: u("photo-1542831371-29b0f74f9713") },
      { id: "arduino", title: "Arduino", cat: "Electronics", modes: ["In Person"], rating: 4.6, desc: "Explore robotics and electronics, creating interactive projects with sensors and actuators.", image: u("photo-1553406830-ef2513450d76") },
      { id: "web", title: "Web Development", cat: "Programming", modes: ["Online", "In Person"], rating: 4.8, desc: "Build websites, learn HTML, CSS, and JavaScript, and create interactive web pages.", image: u("photo-1547658719-da2b51169166") },
    ],
  },
  {
    id: "g8-10",
    title: "Grade 8–10",
    subtitle: "Specialized Skills",
    courses: [
      { id: "python", title: "Python", cat: "AI & Machine Learning", modes: ["Online", "In Person"], rating: 4.9, desc: "Develop advanced programming skills, data analysis, machine learning, and automation.", image: u("photo-1526379879527-8559ecfcb0c8") },
      { id: "iot", title: "IoT (Internet of Things)", cat: "IoT", modes: ["In Person"], rating: 4.2, desc: "Learn to connect devices, create smart systems, and develop IoT projects.", image: u("photo-1518770660439-4636190af475") },
    ],
  },
  {
    id: "g11-12",
    title: "Grade 11–12",
    subtitle: "Expert-Level Coding",
    courses: [
      { id: "ros2", title: "ROS2 Humble", cat: "Robotics", modes: ["Online"], rating: 4.7, desc: "Master robotics and autonomous systems programming, navigation, and control.", image: u("photo-1561557944-6e7860d1a7eb") },
    ],
  },
];

const INSTRUCTORS = [
  {
    name: "Kamran", image: "/images/kamran.jpg",
    role: "CEO, TechTics Club",
    bio: "Kamran, the CEO of TechTics Club, is a highly skilled instructor proficient in multiple programming languages. His exceptional knowledge and expertise are truly impressive.",
  },
  {
    name: "Asil", image: "/images/asil.jpg",
    role: "Co-Founder, TechTics Club",
    bio: "Meet Asil, a robotics enthusiast and expert instructor specializing in Arduino. With hands-on experience and passion for innovation, Asil guides students and professionals in exploring the world of robotics and automation. His expertise empowers learners to build and create cutting-edge projects.",
  },
];

/* Shortened from your screenshot – paste the full text if you prefer. */
const TESTIMONIALS = [
  { name: "Rohma", role: "Student Ambassador, Jaffer Public School", quote: "Ending 2026 with such a remarkable event was truly unforgettable. RoboFest 2026 provided the perfect platform for robotics enthusiasts to showcase their skills, exchange ideas, and compete with talented students. The competition was intense, filled with innovation, teamwork, and excitement.", image: "/images/rohma.jpg" },
  { name: "Mudassir Ali Syed", role: "Sir Syed University", quote: "The TechTics Club organized RoboFest for the first time in Karachi, and I was fortunate to participate as a volunteer. It was an amazing experience to witness young minds showcasing their talent, creativity, and passion for robotics. Seeing children engage in such an educational and exciting competition was truly inspiring.", image: "/images/mudassir.jpg" },
  { name: "Navira Nasir", role: "PAF KIET", quote: "ROBOFEST'22 showcased an incredible display of talent and innovation from all participating teams. The event united aspiring students and robotics enthusiasts, providing them with a platform to demonstrate their technical skills and creativity. Through various challenges and tasks, participants exhibited remarkable problem-solving abilities.", image: "/images/navira.jpg" },
  { name: "Amna Mustafa", role: "Habib Girls School", quote: "A massive shoutout and huge thank you to TechTics Club for hosting me at an incredible 5-day event at Lincoln Corner! I had the privilege of meeting and guiding some brilliant young minds as they explored robotics—it was truly a blast! The experience was filled with learning, inspiration, and unforgettable moments.", image: "/images/amna.jpg" },
  { name: "Saif Ayaz", role: "Discovery Centre School", quote: "The atmosphere was electric with excitement and creativity as we joined talented students from various schools to showcase our robotic skills. While we finished in third place, I couldn't have been prouder of our collective effort and determination. We gave our all, pushing our robots to their limits.", image: "/images/saif.png" },
  { name: "Hadia Mushtaq", role: "Trainer, Robotics Boot Camp", quote: "I'm truly honored to have facilitated the 'Code Your Own Robot' workshop at British Council Karachi, organized by TechTics Club. It was a rewarding experience, where I had the privilege of inspiring and guiding future innovators in the field of robotics. Seeing the participants engage with the material was incredibly fulfilling.", image: "/images/hadia.jpg" },
  { name: "Sarim Ansari", role: "Karachi Youth STEM Learning Festival", quote: "I'm beyond excited to have been a part of the Karachi Youth STEM Learning Festival, hosted by the School Education & Literacy Department of Govt. Of Sindh! As a representative of TechTics Club, I had the privilege of guiding students and sharing insights into the fascinating world of robotics. It was truly inspiring to witness the enthusiasm and creativity of the young minds." },
  { name: "Iffat Iqbal", role: "Ziauddin University, RoboFest '24", quote: "On 21st & 22nd December 2024, TechTics Club organized RoboFest 2024, where numerous schools participated and learned new things. In short, it felt like Science, Technology, and Robotics all came together in one exciting mix! Being a volunteer was an incredible experience full of learning. I truly enjoyed interacting with the kids and working alongside the amazing team.", image: "/images/iffat.jpg" },
];

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

const I = {
  search: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  quote: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d="M10 6H5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3c0 2-1 3-3 4v2c4-.5 7-3 7-8V8a2 2 0 0 0-2-2Zm11 0h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3c0 2-1 3-3 4v2c4-.5 7-3 7-8V8a2 2 0 0 0-2-2Z" fill="currentColor" />
    </svg>
  ),
};

function Stars({ value }) {
  return (
    <span className="crs-stars" role="img" aria-label={`Rated ${value} out of 5`}>
      <span className="crs-stars__base">★★★★★</span>
      <span className="crs-stars__fill" style={{ width: `${(value / 5) * 100}%` }}>★★★★★</span>
      <b>{value.toFixed(1)}</b>
    </span>
  );
}

function Cover({ src, alt, cat }) {
  const [failed, setFailed] = useState(false);
  const hue = HUE[cat] || "#1d6bff";
  return (
    <div
      className="crs-cover"
      style={{ "--hue": hue }}
    >
      {!failed && <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
    </div>
  );
}

function initials(name) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

/* -------------------------------------------------------------------------- */
/*  Enrollment dialog                                                         */
/* -------------------------------------------------------------------------- */

function EnrollDialog({ course, onClose }) {
  const closeRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", mode: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!course) return undefined;
    setForm({ name: "", email: "", mode: course.modes[0] });
    setErrors({});
    setDone(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [course, onClose]);

  if (!course) return null;

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    // TODO: POST { course: course.id, ...form } to your backend here.
    setDone(true);
  };

  return (
    <div className="crs-modal" role="dialog" aria-modal="true" aria-labelledby="crs-enroll-title" onClick={onClose}>
      <div className="crs-dialog" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="crs-dialog__close" onClick={onClose} aria-label="Close">
          {I.close}
        </button>
        {done ? (
          <div className="crs-dialog__done">
            <span className="crs-dialog__check" aria-hidden="true">✓</span>
            <h2 id="crs-enroll-title">You're on the list</h2>
            <p>
              Thanks, {form.name.split(" ")[0]}. We'll email <strong>{form.email}</strong> with
              next steps for <strong>{course.title}</strong>.
            </p>
            <button type="button" className="crs-btn crs-btn--primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="crs-enroll-title">Enroll in {course.title}</h2>
            <p className="crs-dialog__sub">Leave your details and we'll get in touch with schedules and fees.</p>

            <label htmlFor="crs-name">Full name</label>
            <input
              id="crs-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={!!errors.name}
              autoComplete="name"
            />
            {errors.name && <span className="crs-error">{errors.name}</span>}

            <label htmlFor="crs-email">Email address</label>
            <input
              id="crs-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={!!errors.email}
              autoComplete="email"
            />
            {errors.email && <span className="crs-error">{errors.email}</span>}

            {course.modes.length > 1 && (
              <fieldset>
                <legend>Preferred format</legend>
                {course.modes.map((m) => (
                  <label key={m} className={`crs-radio ${form.mode === m ? "is-on" : ""}`}>
                    <input
                      type="radio"
                      name="mode"
                      checked={form.mode === m}
                      onChange={() => setForm({ ...form, mode: m })}
                    />
                    {m}
                  </label>
                ))}
              </fieldset>
            )}

            <button type="submit" className="crs-btn crs-btn--primary crs-btn--block">
              Request enrollment {I.arrow}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function Courses() {
  const [cat, setCat] = useState("All Courses");
  const [mode, setMode] = useState("Any format");
  const [query, setQuery] = useState("");
  const [enrolling, setEnrolling] = useState(null);

  const closeEnroll = useCallback(() => setEnrolling(null), []);

  const levels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEVELS.map((l) => ({
      ...l,
      courses: l.courses.filter(
        (c) =>
          (cat === "All Courses" || c.cat === cat) &&
          (mode === "Any format" || c.modes.includes(mode)) &&
          (!q || `${c.title} ${c.desc} ${c.cat}`.toLowerCase().includes(q))
      ),
    })).filter((l) => l.courses.length > 0);
  }, [cat, mode, query]);

  const total = levels.reduce((n, l) => n + l.courses.length, 0);
  const allCount = LEVELS.reduce((n, l) => n + l.courses.length, 0);
  const reset = () => {
    setCat("All Courses");
    setMode("Any format");
    setQuery("");
  };

  return (
    <main className="crs">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="crs-hero">
        <div className="crs-hero__glow" aria-hidden="true" />
        <div className="crs-container crs-hero__inner">
          <h1>Expand your knowledge with our courses</h1>
          <p>
            Discover a wide range of courses designed to help you master new skills and advance your
            career in technology and innovation.
          </p>
          <div className="crs-search">
            {I.search}
            <input
              type="search"
              placeholder="Search courses (try Python, Arduino, robotics)"
              aria-label="Search courses"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <ul className="crs-hero__facts">
            <li><strong>{allCount}</strong> courses</li>
            <li><strong>5</strong> grade tracks</li>
            <li><strong>Online</strong> &amp; in person</li>
          </ul>
        </div>
      </section>

      {/* ----------------------------- FILTERS ---------------------------- */}
      <div className="crs-filters">
        <div className="crs-container crs-filters__inner">
          <div className="crs-chips" role="group" aria-label="Filter by subject">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`crs-chip ${cat === c ? "is-active" : ""}`}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="crs-seg" role="group" aria-label="Filter by format">
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                className={mode === m ? "is-active" : ""}
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ----------------------------- CATALOG ---------------------------- */}
      <div className="crs-container crs-catalog">
        <p className="crs-result" role="status">
          Showing <strong>{total}</strong> of {allCount} courses
          {(cat !== "All Courses" || mode !== "Any format" || query) && (
            <button type="button" onClick={reset}>Clear filters</button>
          )}
        </p>

        {total === 0 && (
          <div className="crs-empty">
            <h2>No courses match yet</h2>
            <p>Try a different subject or format, or clear the filters.</p>
            <button type="button" className="crs-btn crs-btn--primary" onClick={reset}>Clear filters</button>
          </div>
        )}

        {levels.map((l) => (
          <section key={l.id} className="crs-level" aria-labelledby={`lvl-${l.id}`}>
            <header className="crs-level__head">
              <span className="crs-level__grade">{l.title}</span>
              <h2 id={`lvl-${l.id}`}>{l.subtitle}</h2>
            </header>
            <div className="crs-grid">
              {l.courses.map((c) => (
                <article key={c.id} className="crs-card" style={{ "--hue": HUE[c.cat] }}>
                  <Cover src={c.image} alt="" cat={c.cat} />
                  <div className="crs-card__body">
                    <div className="crs-card__tags">
                      <span className="crs-pill">{c.cat}</span>
                      <span className="crs-mode">{c.modes.join(" · ")}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                    <div className="crs-card__foot">
                      <Stars value={c.rating} />
                      <button type="button" className="crs-btn crs-btn--primary" onClick={() => setEnrolling(c)}>
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* ---------------------------- INSTRUCTORS ------------------------- */}
      <section className="crs-band" aria-labelledby="crs-instructors">
        <div className="crs-container">
          <header className="crs-head">
            <h2 id="crs-instructors">Meet Our Expert Instructors</h2>
            <p>Practitioners first, teachers always.</p>
          </header>
          <div className="crs-people">
            {INSTRUCTORS.map((p) => (
              <article key={p.name} className="crs-person">
                {p.image ? <img className="crs-avatar crs-avatar--lg" src={p.image} alt="" loading="lazy" /> : <span className="crs-avatar crs-avatar--lg" aria-hidden="true">{initials(p.name)}</span>}
                <div>
                  <h3>{p.name}</h3>
                  <p className="crs-person__role">{p.role}</p>
                  <p>{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- TESTIMONIALS ------------------------- */}
      <section className="crs-container crs-section" aria-labelledby="crs-voices">
        <header className="crs-head crs-head--center">
          <h2 id="crs-voices">What Our Students Say</h2>
          <p>Students, volunteers and trainers on their TechTics experience.</p>
        </header>
        <div className="crs-voices">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="crs-voice">
              <span className="crs-voice__mark">{I.quote}</span>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                {t.image ? <img className="crs-avatar" src={t.image} alt="" loading="lazy" /> : <span className="crs-avatar" aria-hidden="true">{initials(t.name)}</span>}
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------ */}
      <section className="crs-cta">
        <div className="crs-container crs-cta__inner">
          <h2>Ready to start your learning journey?</h2>
          <p>Join thousands of students who have transformed their careers with our expert-led courses.</p>
          <button
            type="button"
            className="crs-btn crs-btn--light"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Enroll Today {I.arrow}
          </button>
        </div>
      </section>

      <EnrollDialog course={enrolling} onClose={closeEnroll} />
    </main>
  );
}
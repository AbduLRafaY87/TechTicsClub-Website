import { useEffect, useMemo, useRef, useState } from "react";
import "./Resources.css";

/* -------------------------------------------------------------------------- */
/*  DATA – add real `href` values (PDF paths, repo links, tool downloads).    */
/* -------------------------------------------------------------------------- */

const u = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = [
  { id: "ebooks", icon: "book", title: "E-Books & Publications", desc: "Access our extensive library of e-books, research papers, and publications covering various technical subjects.", cta: "Browse library", hue: "#1d6bff", target: "library" },
  { id: "video", icon: "video", title: "Video Tutorials", desc: "Watch step-by-step video tutorials created by industry experts to master complex technical concepts.", cta: "Watch videos", hue: "#e4572e" },
  { id: "code", icon: "code", title: "Code Repositories", desc: "Explore our collection of code samples, projects, and templates to jumpstart your development work.", cta: "View repositories", hue: "#6c4cf1" },
  { id: "docs", icon: "doc", title: "Documentation", desc: "Comprehensive documentation for various technologies, frameworks, and tools used in our courses.", cta: "Read docs", hue: "#0b7fab" },
  { id: "exercises", icon: "puzzle", title: "Interactive Exercises", desc: "Practice your skills with hands-on interactive exercises and challenges designed to reinforce learning.", cta: "Try exercises", hue: "#0e9f7e" },
  { id: "webinars", icon: "people", title: "Webinars & Workshops", desc: "Join live and recorded webinars and workshops conducted by industry professionals and educators.", cta: "View schedule", hue: "#d99a06" },
];

const TOPICS = ["All", "Programming", "Robotics", "AI", "IoT", "Electronics", "3D Design"];

const BOOKS = [
  { id: "b1", topic: "Programming", title: "Programming Fundamentals: A Comprehensive Guide", desc: "A complete guide to programming concepts, algorithms, and data structures for beginners and intermediate learners.", author: "Dr. Michael Chen", year: 2023, pages: 320, image: u("photo-1517694712202-14dd9538aa97") },
  { id: "b2", topic: "Robotics", title: "Robotics Engineering: Principles and Applications", desc: "Explore the principles of robotics engineering and their real-world applications in various industries.", author: "Prof. Sarah Johnson", year: 2026, pages: 410, image: u("photo-1581092921461-39b9d08a9b21") },
  { id: "b3", topic: "AI", title: "AI and Machine Learning: From Theory to Practice", desc: "A comprehensive guide to artificial intelligence and machine learning concepts, algorithms, and implementations.", author: "Dr. Emily Rodriguez", year: 2023, pages: 380, image: u("photo-1620712943543-bcc4688e7485") },
  { id: "b4", topic: "IoT", title: "IoT Systems: Design and Implementation", desc: "Learn how to design and implement Internet of Things systems for various applications and industries.", author: "Prof. David Kim", year: 2026, pages: 290, image: u("photo-1563770660941-10a63607692e") },
  { id: "b5", topic: "Electronics", title: "Electronics Design: From Concept to PCB", desc: "A step-by-step guide to electronics design, circuit analysis, and PCB layout for engineers and hobbyists.", author: "Dr. Robert Lee", year: 2021, pages: 350, image: u("photo-1580894732930-0babd100d356") },
  { id: "b6", topic: "3D Design", title: "3D Modeling and Printing: A Practical Guide", desc: "Learn the fundamentals of 3D modeling, design principles, and 3D printing techniques for various applications.", author: "Prof. Jennifer Martinez", year: 2023, pages: 270, image: u("photo-1581093588401-fbb62a02f120") },
];

/* The last four are my guesses – the screenshot hid that row. */
const TOOLS = [
  { id: "t1", icon: "code", name: "Code Editor", desc: "A powerful code editor with syntax highlighting, auto-completion, and debugging features.", platform: "Windows · macOS · Linux" },
  { id: "t2", icon: "robot", name: "Robotics Simulator", desc: "Simulate and test robotic systems in a virtual environment before physical implementation.", platform: "Windows · Linux" },
  { id: "t3", icon: "chip", name: "Circuit Designer", desc: "Design and simulate electronic circuits with an intuitive drag-and-drop interface.", platform: "Windows · macOS" },
  { id: "t4", icon: "cube", name: "3D Modeling Tool", desc: "Create and edit 3D models for printing, visualization, and prototyping.", platform: "Windows · macOS" },
  { id: "t5", icon: "brain", name: "AI Development Kit", desc: "A comprehensive toolkit for developing and testing AI and machine learning models.", platform: "Windows · macOS · Linux" },
  { id: "t6", icon: "wifi", name: "IoT Platform", desc: "Connect, monitor, and control IoT devices with our comprehensive IoT platform.", platform: "Web · Linux" },
  { id: "t7", icon: "board", name: "Project Manager", desc: "Organize and track your projects with our intuitive project management tool.", platform: "Web · Windows" },
  { id: "t8", icon: "chart", name: "Data Analyzer", desc: "Analyze and visualize data with powerful statistical and graphical tools.", platform: "Windows · macOS" },
];

const STATS = [
  { value: 5000, suffix: "+", label: "E-books & publications" },
  { value: 2500, suffix: "+", label: "Video tutorials" },
  { value: 100, suffix: "+", label: "Tools & Software" },
  { value: 1, suffix: "M+", label: "Monthly downloads" },
];

const TOPIC_HUE = {
  Programming: "#6c4cf1",
  Robotics: "#e4572e",
  AI: "#0e9f7e",
  IoT: "#0b7fab",
  Electronics: "#d99a06",
  "3D Design": "#d6409f",
};

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

const P = {
  book: "M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15ZM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7h6M9 11h4",
  video: "M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5v-9ZM15 10l6-3v10l-6-3",
  code: "m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  doc: "M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v5h5M9 13h6M9 17h6",
  puzzle: "M10 4a2 2 0 1 1 4 0v1h4v4h-1a2 2 0 1 0 0 4h1v4h-4v-1a2 2 0 1 0-4 0v1H6v-4h1a2 2 0 1 0 0-4H6V5h4V4Z",
  people: "M4 19v-1a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v1M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 5.2a3 3 0 0 1 0 5.6M20 19v-1a4 4 0 0 0-2.5-3.7",
  robot: "M12 3v3M6 8h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM9 13v1M15 13v1M9 18v2M15 18v2",
  chip: "M8 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM10 10h4v4h-4ZM9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3",
  cube: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM12 12l8-4.5M12 12v9M12 12 4 7.5",
  brain: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1V5a2 2 0 0 0-2-1ZM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1V5a2 2 0 0 1 2-1Z",
  wifi: "M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01",
  board: "M4 5h16v14H4ZM9 5v14M15 5v14M4 11h5M15 9h5",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.5-3.5",
  download: "M12 4v11M7 11l5 5 5-5M5 20h14",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20a7 7 0 0 1 14 0",
  cal: "M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM4 10h16M8 3v4M16 3v4",
  arrow: "M5 12h14M13 6l6 6-6 6",
};

function Icon({ name, size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={P[name]} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

function Cover({ src, topic, title }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="res-cover" style={{ "--hue": TOPIC_HUE[topic] || "#1d6bff" }}>
      {!failed ? (
        <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="res-cover__fallback" aria-hidden="true">
          <Icon name="book" size={34} />
          <small>{title.split(":")[0]}</small>
        </span>
      )}
    </div>
  );
}

/** Counts up once, when scrolled into view. Respects reduced motion. */
function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setN(value);
      return undefined;
    }
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min((t - start) / 1400, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function SearchBox({ value, onChange, onSubmit, placeholder, id, dark }) {
  return (
    <form
      className={`res-search ${dark ? "res-search--dark" : ""}`}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Icon name="search" size={20} />
      <input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label="Search resources"
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function Resources() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const libraryRef = useRef(null);

  const goToLibrary = () =>
    libraryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const books = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter(
      (b) =>
        (topic === "All" || b.topic === topic) &&
        (!q || `${b.title} ${b.desc} ${b.author} ${b.topic}`.toLowerCase().includes(q))
    );
  }, [query, topic]);

  const tools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? TOOLS.filter((t) => `${t.name} ${t.desc}`.toLowerCase().includes(q)) : TOOLS;
  }, [query]);

  const reset = () => {
    setQuery("");
    setTopic("All");
  };

  return (
    <main className="res">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="res-hero">
        <div className="res-hero__glow" aria-hidden="true" />
        <div className="res-container res-hero__inner">
          <h1>Educational Resources</h1>
          <p>
            Access a comprehensive collection of learning materials, tools, and resources to support your
            educational journey.
          </p>
          <SearchBox
            id="res-hero-search"
            value={query}
            onChange={setQuery}
            onSubmit={goToLibrary}
            placeholder="Search books, tools, topics"
          />
          <ul className="res-hero__tags" aria-label="Popular searches">
            {["Python", "Robotics", "IoT", "3D"].map((t) => (
              <li key={t}>
                <button type="button" onClick={() => { setQuery(t); goToLibrary(); }}>
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------- CATEGORIES --------------------------- */}
      <section className="res-container res-categories" aria-labelledby="res-cats">
        <header className="res-head">
          <h2 id="res-cats">Resource Categories</h2>
          <p>Six ways to learn, whichever works best for you.</p>
        </header>
        <div className="res-cats">
          {CATEGORIES.map((c) => (
            <article key={c.id} className="res-cat" style={{ "--hue": c.hue }}>
              <span className="res-cat__icon">
                <Icon name={c.icon} size={26} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <a
                className="res-cat__cta"
                href={c.href || "#"}
                onClick={(e) => {
                  if (!c.href) {
                    e.preventDefault();
                    if (c.target === "library") goToLibrary();
                  }
                }}
              >
                {c.cta}
                <Icon name="arrow" size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ------------------------- DIGITAL LIBRARY ------------------------ */}
      <section className="res-band" ref={libraryRef} aria-labelledby="res-library">
        <div className="res-container">
          <header className="res-head res-head--row">
            <div>
              <h2 id="res-library">Digital Library</h2>
              <p>Free PDF guides written by our instructors and partner professors.</p>
            </div>
            <div className="res-chips" role="group" aria-label="Filter by topic">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`res-chip ${topic === t ? "is-active" : ""}`}
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </header>

          {query && (
            <p className="res-query" role="status">
              Results for <strong>“{query}”</strong>
              <button type="button" onClick={reset}>Clear</button>
            </p>
          )}

          {books.length === 0 ? (
            <div className="res-empty" role="status">
              <h3>No books found</h3>
              <p>Try another keyword or topic.</p>
              <button type="button" className="res-btn" onClick={reset}>Reset search</button>
            </div>
          ) : (
            <div className="res-books">
              {books.map((b) => (
                <article key={b.id} className="res-book" style={{ "--hue": TOPIC_HUE[b.topic] }}>
                  <Cover src={b.image} topic={b.topic} title={b.title} />
                  <div className="res-book__body">
                    <span className="res-pill">{b.topic}</span>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                    <ul className="res-book__meta">
                      <li><Icon name="user" size={14} /> {b.author}</li>
                      <li><Icon name="cal" size={14} /> {b.year}</li>
                      <li>{b.pages} pages</li>
                    </ul>
                    <a
                      className="res-btn res-btn--block"
                      href={b.href || "#"}
                      download={b.href ? "" : undefined}
                      onClick={(e) => !b.href && e.preventDefault()}
                    >
                      <Icon name="download" size={18} />
                      Download PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ----------------------------- TOOLS ------------------------------ */}
      <section className="res-container res-tools" aria-labelledby="res-tools">
        <header className="res-head">
          <h2 id="res-tools">Tools &amp; Software</h2>
          <p>The same software we use in our labs and workshops.</p>
        </header>
        {tools.length === 0 ? (
          <p className="res-note">No tools match “{query}”.</p>
        ) : (
          <ul className="res-toolgrid">
            {tools.map((t) => (
              <li key={t.id} className="res-tool">
                <span className="res-tool__icon">
                  <Icon name={t.icon} size={24} />
                </span>
                <div className="res-tool__text">
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                  <small>{t.platform}</small>
                </div>
                <a
                  className="res-tool__dl"
                  href={t.href || "#"}
                  aria-label={`Download ${t.name}`}
                  onClick={(e) => !t.href && e.preventDefault()}
                >
                  <Icon name="download" size={18} />
                  <span>Download</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---------------------------- STATISTICS -------------------------- */}
      <section className="res-stats" aria-label="Resource statistics">
        <div className="res-container">
          <dl>
            {STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------ CTA ------------------------------- */}
      <section className="res-cta" aria-labelledby="res-cta-title">
        <div className="res-container res-cta__inner">
          <h2 id="res-cta-title">Find the Resources You Need</h2>
          <p>Search our extensive collection of educational resources to find exactly what you're looking for.</p>
          <SearchBox
            id="res-cta-search"
            dark
            value={query}
            onChange={setQuery}
            onSubmit={goToLibrary}
            placeholder="Search for resources"
          />
        </div>
      </section>
    </main>
  );
}
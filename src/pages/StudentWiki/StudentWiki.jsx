import { useMemo, useRef, useState } from "react";
import "./StudentWiki.css";

/* -------------------------------------------------------------------------- */
/*  DATA – replace with your API / CMS. Add `href` to link real article pages.*/
/* -------------------------------------------------------------------------- */

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = [
  { id: "programming", icon: "code", name: "Programming & Development", count: 245, hue: "#6c4cf1", desc: "Programming languages, frameworks, development methodologies, and best practices." },
  { id: "robotics", icon: "robot", name: "Robotics & Automation", count: 187, hue: "#e4572e", desc: "Robotics principles, automation technologies, control systems, and practical applications." },
  { id: "ai", icon: "brain", name: "AI & Machine Learning", count: 156, hue: "#0e9f7e", desc: "Artificial intelligence concepts, machine learning algorithms, neural networks, and implementations." },
  { id: "electronics", icon: "chip", name: "Electronics & Circuits", count: 132, hue: "#d99a06", desc: "Electronic components, circuit design, PCB layout, and embedded systems development." },
  { id: "iot", icon: "network", name: "IoT & Connected Systems", count: 118, hue: "#0b7fab", desc: "Internet of Things technologies, connected devices, smart systems, and IoT applications." },
  { id: "3d", icon: "cube", name: "3D Modeling & Printing", count: 95, hue: "#d6409f", desc: "3D modeling techniques, design principles, 3D printing technologies, and applications." },
];

const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

const ARTICLES = [
  { id: "a1", cat: "programming", title: "Mastering Python: A Comprehensive Guide to Data Structures and Algorithms", excerpt: "An in-depth exploration of Python's data structures and algorithms with practical examples and performance analysis.", author: "John Smith", date: "2023-06-15", read: 14, image: u("photo-1461749280684-dccba630e2f6") },
  { id: "a2", cat: "robotics", title: "Building Autonomous Robots: From Sensors to Decision Making", excerpt: "A comprehensive guide to designing and programming autonomous robots with various sensors and decision-making algorithms.", author: "Sarah Chen", date: "2023-05-22", read: 18, image: u("photo-1485827404703-89b55fcc595e") },
  { id: "a3", cat: "ai", title: "Understanding Neural Networks: A Student's Guide to Deep Learning", excerpt: "An accessible introduction to neural networks and deep learning concepts with practical implementation examples.", author: "Michael Johnson", date: "2023-07-03", read: 16, image: u("photo-1677442136019-21780ecad995") },
  { id: "a4", cat: "electronics", title: "PCB Design Best Practices: From Schematic to Fabrication", excerpt: "A comprehensive guide to PCB design workflow, component placement, routing techniques, and design for manufacturing.", author: "David Kim", date: "2023-04-18", read: 12, image: u("photo-1518770660439-4636190af475") },
  { id: "a5", cat: "iot", title: "Building IoT Systems: From Sensors to Cloud Integration", excerpt: "A step-by-step guide to designing and implementing IoT systems, including sensor selection, connectivity, and cloud integration.", author: "Emily Rodriguez", date: "2023-03-05", read: 15, image: u("photo-1553406830-ef2513450d76") },
  { id: "a6", cat: "3d", title: "Advanced 3D Printing Techniques for Functional Prototypes", excerpt: "Explore advanced 3D printing techniques, material selection, and post-processing methods for creating functional prototypes.", author: "Robert Lee", date: "2023-02-12", read: 11, image: u("photo-1581092160562-40aa08e78837") },
];

const CONTRIBUTORS = [
  { name: "John Smith", role: "Programming Expert", articles: 45, edits: 128, rating: 4.9 },
  { name: "Sarah Chen", role: "Robotics Specialist", articles: 38, edits: 105, rating: 4.8 },
  { name: "Michael Johnson", role: "AI Researcher", articles: 32, edits: 94, rating: 4.7 },
  { name: "Emily Rodriguez", role: "IoT Expert", articles: 29, edits: 87, rating: 4.6 },
];

const WAYS = [
  { title: "Write new articles", desc: "Share what you've learned on technical topics." },
  { title: "Improve existing content", desc: "Edit for clarity, accuracy and structure." },
  { title: "Add diagrams and code", desc: "Examples and illustrations make ideas stick." },
  { title: "Review technical details", desc: "Help verify information before it's published." },
];

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

const P = {
  code: "m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  robot: "M12 3v3M6 8h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM9 13v1M15 13v1M9 18v2M15 18v2",
  brain: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1V5a2 2 0 0 0-2-1ZM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1V5a2 2 0 0 1 2-1Z",
  chip: "M8 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM10 10h4v4h-4ZM9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3",
  network: "M9 4h6v5H9ZM3 15h6v5H3ZM15 15h6v5h-6ZM12 9v3M6 15v-3h12v3",
  cube: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM12 12l8-4.5M12 12v9M12 12 4 7.5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.5-3.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  check: "m5 12.5 4.5 4.5L19 7.5",
  star: "m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9L12 3.5Z",
  pen: "M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4",
};

function Icon({ name, size = 22, fill = "none" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={fill} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={P[name]} />
    </svg>
  );
}

function Img({ src, className, fallbackIcon = "pen" }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <span className={`wik-imgfb ${className || ""}`} aria-hidden="true">
        <Icon name={fallbackIcon} size={34} />
      </span>
    );
  return <img className={className} src={src} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

const initials = (n) => n.split(" ").map((p) => p[0]).join("").slice(0, 2);
const fmtDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function StudentWiki() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("newest");
  const articlesRef = useRef(null);

  const goToArticles = () =>
    articlesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const selectCategory = (id) => {
    setCat(id);
    goToArticles();
  };

  const articles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ARTICLES.filter(
      (a) =>
        (cat === "all" || a.cat === cat) &&
        (!q || `${a.title} ${a.excerpt} ${a.author}`.toLowerCase().includes(q))
    );
    return [...list].sort((a, b) =>
      sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
  }, [query, cat, sort]);

  const totalArticles = CATEGORIES.reduce((n, c) => n + c.count, 0);
  const filtering = cat !== "all" || query.trim() !== "";
  const reset = () => {
    setCat("all");
    setQuery("");
  };

  return (
    <main className="wik">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="wik-hero">
        <div className="wik-hero__glow" aria-hidden="true" />
        <div className="wik-container wik-hero__inner">
          <h1>Student Wiki</h1>
          <p>
            A knowledge base written by students, for students. Explore, learn and
            add to our growing library of technical know-how.
          </p>
          <ul className="wik-hero__stats">
            <li><strong>{totalArticles.toLocaleString("en-US")}</strong> articles</li>
            <li><strong>{CATEGORIES.length}</strong> categories</li>
            <li><strong>{CONTRIBUTORS.length}</strong> top contributors</li>
          </ul>
          <button type="button" className="wik-btn wik-btn--primary wik-btn--lg" onClick={goToArticles}>
            Start exploring <Icon name="arrow" size={18} />
          </button>
        </div>
      </section>

      {/* --------------------------- CATEGORIES --------------------------- */}
      <section className="wik-container wik-categories" aria-labelledby="wik-cats">
        <header className="wik-head">
          <h2 id="wik-cats">Wiki categories</h2>
          <p>Pick a subject to see its latest articles.</p>
        </header>
        <div className="wik-cats">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`wik-cat ${cat === c.id ? "is-active" : ""}`}
              style={{ "--hue": c.hue }}
              onClick={() => selectCategory(c.id)}
              aria-pressed={cat === c.id}
            >
              <span className="wik-cat__top">
                <span className="wik-cat__icon"><Icon name={c.icon} size={24} /></span>
                <span className="wik-cat__count">
                  <strong>{c.count}</strong> articles
                </span>
              </span>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <span className="wik-cat__cta">
                Explore category <Icon name="arrow" size={16} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ----------------------- FEATURED ARTICLES ------------------------ */}
      <section className="wik-band" ref={articlesRef} aria-labelledby="wik-articles">
        <div className="wik-container">
          <header className="wik-head wik-head--row">
            <div>
              <h2 id="wik-articles">Featured articles</h2>
              <p>
                {filtering
                  ? `${articles.length} ${articles.length === 1 ? "article" : "articles"} found`
                  : "Hand-picked guides from our community."}
              </p>
            </div>
            <div className="wik-controls">
              <label className="wik-select">
                <span className="wik-sr">Category</span>
                <select value={cat} onChange={(e) => setCat(e.target.value)}>
                  <option value="all">All categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
              <label className="wik-select">
                <span className="wik-sr">Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </label>
            </div>
          </header>

          {filtering && (
            <p className="wik-filterbar">
              {query && <span className="wik-token">“{query}”</span>}
              {cat !== "all" && <span className="wik-token">{CAT[cat].name}</span>}
              <button type="button" onClick={reset}>Clear all</button>
            </p>
          )}

          {articles.length === 0 ? (
            <div className="wik-empty" role="status">
              <h3>No articles found</h3>
              <p>Try a different keyword or category. Or write the article we're missing.</p>
              <button type="button" className="wik-btn wik-btn--dark" onClick={reset}>Reset filters</button>
            </div>
          ) : (
            <div className="wik-articles">
              {articles.map((a, i) => (
                <article
                  key={a.id}
                  className={`wik-article ${i === 0 && articles.length > 2 ? "wik-article--lead" : ""}`}
                  style={{ "--hue": CAT[a.cat].hue }}
                >
                  <div className="wik-article__img">
                    <Img src={a.image} fallbackIcon={CAT[a.cat].icon} />
                  </div>
                  <div className="wik-article__body">
                    <div className="wik-article__tags">
                      <span className="wik-pill">{CAT[a.cat].name.split(" & ")[0]}</span>
                      <span className="wik-read"><Icon name="clock" size={14} /> {a.read} min read</span>
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                    <div className="wik-article__foot">
                      <span className="wik-by">
                        <span className="wik-avatar wik-avatar--sm" aria-hidden="true">{initials(a.author)}</span>
                        <span>
                          <strong>{a.author}</strong>
                          <small>{fmtDate(a.date)}</small>
                        </span>
                      </span>
                      <a
                        className="wik-link"
                        href={a.href || "#"}
                        onClick={(e) => !a.href && e.preventDefault()}
                      >
                        Read article <Icon name="arrow" size={16} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* --------------------------- CONTRIBUTORS ------------------------- */}
      <section className="wik-container wik-section" aria-labelledby="wik-top">
        <header className="wik-head">
          <h2 id="wik-top">Top contributors</h2>
          <p>The people keeping the wiki accurate, current and useful.</p>
        </header>
        <ol className="wik-board">
          {CONTRIBUTORS.map((p, i) => (
            <li key={p.name} className="wik-person">
              <span className={`wik-rank wik-rank--${i + 1}`}>{i + 1}</span>
              <span className="wik-avatar" aria-hidden="true">{initials(p.name)}</span>
              <div className="wik-person__id">
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </div>
              <dl className="wik-person__stats">
                <div><dt>Articles</dt><dd>{p.articles}</dd></div>
                <div><dt>Edits</dt><dd>{p.edits}</dd></div>
                <div>
                  <dt>Rating</dt>
                  <dd className="wik-rating"><Icon name="star" size={14} fill="currentColor" /> {p.rating.toFixed(1)}</dd>
                </div>
              </dl>
              <a className="wik-btn wik-btn--ghost" href={p.href || "#"} onClick={(e) => !p.href && e.preventDefault()}>
                View profile
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------ SEARCH ---------------------------- */}
      <section className="wik-search" aria-labelledby="wik-search-title">
        <div className="wik-container wik-search__inner">
          <h2 id="wik-search-title">Find wiki articles</h2>
          <p>Search every student-contributed article for exactly what you need.</p>
          <form
            className="wik-searchbox"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              goToArticles();
            }}
          >
            <Icon name="search" size={20} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, topics, authors"
              aria-label="Search wiki articles"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      {/* --------------------------- CONTRIBUTE --------------------------- */}
      <section className="wik-container wik-section wik-contribute" aria-labelledby="wik-contribute">
        <div className="wik-contribute__copy">
          <h2 id="wik-contribute">Contribute to the wiki</h2>
          <p>
            Share your knowledge with the community. Write new articles, polish
            existing ones, or suggest improvements to help build a comprehensive
            knowledge base.
          </p>
          <ul>
            {WAYS.map((w) => (
              <li key={w.title}>
                <span className="wik-tick"><Icon name="check" size={14} /></span>
                <span>
                  <strong>{w.title}</strong>
                  <small>{w.desc}</small>
                </span>
              </li>
            ))}
          </ul>
          <a className="wik-btn wik-btn--primary wik-btn--lg" href="#" onClick={(e) => e.preventDefault()}>
            Start contributing <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="wik-contribute__media">
          <Img src={u("photo-1522202176988-66273c2fd55f", 1200)} />
          <span className="wik-contribute__badge">
            <strong>{totalArticles.toLocaleString("en-US")}</strong>
            articles and counting
          </span>
        </div>
      </section>
    </main>
  );
}
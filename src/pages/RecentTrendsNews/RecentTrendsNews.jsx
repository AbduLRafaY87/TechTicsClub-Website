import { useMemo, useState } from "react";
import "./RecentTrendsNews.css";

/* -------------------------------------------------------------------------- */
/*  DATA – swap these arrays for an API / CMS later. `href` is optional:      */
/*  add it when you have real article pages.                                  */
/* -------------------------------------------------------------------------- */

const CATEGORIES = [
  "All",
  "Robotics",
  "AI",
  "VR/AR",
  "Events",
  "Workshops",
  "Careers",
  "Industry",
  "Startups",
];

const FEATURED = {
  id: "f1",
  category: "AI",
  title: "Quantum Computing Breakthrough Promises New Era in AI Development",
  excerpt:
    "Scientists have achieved a major breakthrough in quantum computing that could revolutionize artificial intelligence capabilities, making complex calculations thousands of times faster than current systems.",
  date: "March 18, 2025",
  readTime: 6,
  image:
    "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1400&q=80",
};

const TRENDING = [
  { label: "Quantum Computing", q: "quantum", reads: "12.4k reads" },
  { label: "Generative AI", q: "multimodal", reads: "9.8k reads" },
  { label: "Soft Robotics", q: "robotics", reads: "7.1k reads" },
  { label: "Mixed Reality", q: "reality", reads: "5.6k reads" },
  { label: "Sustainable Tech", q: "education", reads: "4.2k reads" },
];

const TRENDS = [
  {
    id: "t1",
    category: "Robotics",
    title: "Soft Robotics: The Future of Human-Machine Interaction",
    excerpt:
      "New developments in soft robotics are creating machines that can safely interact with humans, opening up possibilities for healthcare, education, and daily assistance.",
    date: "March 15, 2025",
    readTime: 5,
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "t2",
    category: "AI",
    title: "Multimodal AI Models Transforming Education",
    excerpt:
      "The latest generation of multimodal AI systems can understand and generate text, images, and audio, creating personalized learning experiences for students of all abilities.",
    date: "March 12, 2025",
    readTime: 4,
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "t3",
    category: "VR/AR",
    title: "Mixed Reality Classrooms: Learning Beyond Boundaries",
    excerpt:
      "Schools are adopting mixed reality technologies that blend virtual and physical environments, allowing students to explore historical sites, conduct virtual experiments, and collaborate globally.",
    date: "March 10, 2025",
    readTime: 4,
    image:
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=900&q=80",
  },
];

const UPDATES = [
  {
    id: "u1",
    category: "Events",
    kind: "Event",
    title: "TechTics Team Wins International Robotics Championship",
    excerpt:
      "Our robotics team has secured first place at the International Robotics Championship in Tokyo, competing against 45 teams from 23 countries with their innovative autonomous rescue robot.",
    date: "March 18, 2025",
    day: "18",
    month: "Mar",
    cta: "Read the story",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "u2",
    category: "Workshops",
    kind: "Registration open",
    title: "AI & Robotics Summer Bootcamp: Registration Now Open",
    excerpt:
      "Join our intensive 4-week summer bootcamp where participants will learn AI fundamentals, robotics programming, and build their own intelligent robot with guidance from industry experts.",
    date: "March 16, 2025",
    day: "16",
    month: "Mar",
    cta: "Register now",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80",
  },
];

const INSIGHTS = [
  {
    id: "i1",
    category: "Careers",
    title: "The Most In-Demand Tech Skills for 2025–2026",
    excerpt:
      "Our analysis of global job markets reveals the top technical skills employers are seeking, with quantum computing, AI ethics, and human-AI collaboration leading the list.",
    date: "March 14, 2025",
    readTime: 7,
    image:
      "https://images.unsplash.com/photo-1573167507387-6b4b98cb7c13?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "i2",
    category: "Industry",
    title: "Tech Giants Launch $5 Billion Education Initiative",
    excerpt:
      "A consortium of leading technology companies has announced a joint $5 billion initiative to transform STEM education globally, focusing on underserved communities and emerging technologies.",
    date: "March 13, 2025",
    readTime: 5,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "i3",
    category: "Startups",
    title: "EdTech Startup Raises $120M to Democratize AI Education",
    excerpt:
      "A promising startup has secured $120 million in Series B funding to expand its AI education platform that makes advanced technical learning accessible to students worldwide regardless of background.",
    date: "March 11, 2025",
    readTime: 4,
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=600&q=80",
  },
];

/* Each category gets its own hue (used as a CSS variable on the element). */
const CAT_HUE = {
  Robotics: "#e4572e",
  AI: "#6c4cf1",
  "VR/AR": "#0e9f7e",
  Events: "#d99a06",
  Workshops: "#2f80ed",
  Careers: "#0b7fab",
  Industry: "#3b5bdb",
  Startups: "#0a8f5a",
};

/* -------------------------------------------------------------------------- */
/*  Small building blocks                                                     */
/* -------------------------------------------------------------------------- */

const Icon = {
  arrow: (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  bookmark: (filled) => (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M6 4h12v17l-6-4-6 4z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  trend: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="m3 17 6-6 4 4 8-8M15 7h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
};

/** Image with a graceful gradient fallback if the URL fails or is blocked. */
function Cover({ src, alt = "", className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`rtn-cover ${className}`}>
      {!failed && (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function Tag({ category, children }) {
  return (
    <span className="rtn-tag" style={{ "--hue": CAT_HUE[category] || "#2f80ed" }}>
      {children || category}
    </span>
  );
}

function Meta({ date, readTime }) {
  return (
    <p className="rtn-meta">
      <time>{date}</time>
      {readTime && (
        <span className="rtn-meta__read">
          {Icon.clock} {readTime} min read
        </span>
      )}
    </p>
  );
}

function ReadLink({ href, children = "Read more" }) {
  return (
    <a
      className="rtn-link"
      href={href || "#"}
      onClick={(e) => {
        if (!href) e.preventDefault(); // remove once real article pages exist
      }}
    >
      {children}
      {Icon.arrow}
    </a>
  );
}

function SectionHead({ title, subtitle, count }) {
  return (
    <header className="rtn-section__head">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <span className="rtn-section__count">
        {count} {count === 1 ? "story" : "stories"}
      </span>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function RecentTrendsNews() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(() => new Set());
  const [email, setEmail] = useState("");
  const [subscribe, setSubscribe] = useState({ state: "idle", message: "" });

  const toggleSaved = (id) =>
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (item) =>
      (category === "All" || item.category === category) &&
      (!q || `${item.title} ${item.excerpt}`.toLowerCase().includes(q));
  }, [category, query]);

  const trends = TRENDS.filter(matches);
  const updates = UPDATES.filter(matches);
  const insights = INSIGHTS.filter(matches);
  const total = trends.length + updates.length + insights.length;
  const filtering = category !== "All" || query.trim() !== "";

  const clearFilters = () => {
    setCategory("All");
    setQuery("");
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      setSubscribe({ state: "error", message: "Enter a valid email address, like name@example.com." });
      return;
    }
    // TODO: send `email` to your backend / newsletter service here.
    setSubscribe({ state: "success", message: "You're subscribed. Watch your inbox for the next digest." });
    setEmail("");
  };

  return (
    <main className="rtn">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="rtn-hero" aria-labelledby="rtn-hero-title">
        <div className="rtn-hero__grid" aria-hidden="true" />
        <div className="rtn-container rtn-hero__inner">
          <div className="rtn-hero__intro">
            <h1>Recent Trends &amp; News</h1>
            <p>
              What's moving in AI, robotics and emerging tech, plus the latest from
              the TechTics community.
            </p>
          </div>

          <div className="rtn-hero__layout">
            <article className="rtn-featured">
              <Cover src={FEATURED.image} className="rtn-featured__img" />
              <div className="rtn-featured__shade" aria-hidden="true" />
              <div className="rtn-featured__body">
                <div className="rtn-featured__tags">
                  <span className="rtn-badge">Trending</span>
                  <Tag category={FEATURED.category} />
                </div>
                <h2 id="rtn-hero-title">{FEATURED.title}</h2>
                <p>{FEATURED.excerpt}</p>
                <div className="rtn-featured__foot">
                  <Meta date={FEATURED.date} readTime={FEATURED.readTime} />
                  <ReadLink href={FEATURED.href}>Read full article</ReadLink>
                </div>
              </div>
            </article>

            <aside className="rtn-trending" aria-labelledby="rtn-trending-title">
              <h2 id="rtn-trending-title">
                {Icon.trend}
                Trending Topics
              </h2>
              <ol>
                {TRENDING.map((t, i) => (
                  <li key={t.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(t.q);
                        setCategory("All");
                        document
                          .getElementById("rtn-toolbar")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      <span className="rtn-trending__rank">{i + 1}</span>
                      <span className="rtn-trending__text">
                        <strong>{t.label}</strong>
                        <small>{t.reads}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* ----------------------------- TOOLBAR ---------------------------- */}
      <div className="rtn-toolbar" id="rtn-toolbar">
        <div className="rtn-container rtn-toolbar__inner">
          <div className="rtn-search">
            {Icon.search}
            <input
              type="search"
              placeholder="Search stories, topics, events"
              aria-label="Search stories"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="rtn-chips" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`rtn-chip ${category === c ? "is-active" : ""}`}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rtn-container rtn-content">
        {total === 0 && (
          <div className="rtn-empty" role="status">
            <h3>No stories match your filters</h3>
            <p>Try a different keyword or category, or clear your filters to see everything.</p>
            <button type="button" className="rtn-btn rtn-btn--primary" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}

        {/* ------------------------- LATEST TRENDS ------------------------ */}
        {trends.length > 0 && (
          <section className="rtn-section" aria-labelledby="rtn-trends">
            <SectionHead
              title="Latest Technology Trends"
              subtitle="The ideas shaping how we learn, build and work."
              count={trends.length}
            />
            <div className={`rtn-bento rtn-bento--${Math.min(trends.length, 3)}`}>
              {trends.map((a, i) => (
                <article
                  key={a.id}
                  className={`rtn-card ${i === 0 && trends.length > 1 ? "rtn-card--lead" : ""}`}
                >
                  <Cover src={a.image} alt={a.title} className="rtn-card__img" />
                  <div className="rtn-card__body">
                    <div className="rtn-card__top">
                      <Tag category={a.category} />
                      <button
                        type="button"
                        className={`rtn-save ${saved.has(a.id) ? "is-saved" : ""}`}
                        aria-pressed={saved.has(a.id)}
                        aria-label={saved.has(a.id) ? "Remove from saved" : "Save for later"}
                        onClick={() => toggleSaved(a.id)}
                      >
                        {Icon.bookmark(saved.has(a.id))}
                      </button>
                    </div>
                    <Meta date={a.date} readTime={a.readTime} />
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                    <ReadLink href={a.href} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ------------------------ CLUB UPDATES -------------------------- */}
        {updates.length > 0 && (
          <section className="rtn-section" aria-labelledby="rtn-updates">
            <SectionHead
              title="TechTics Club updates"
              subtitle="Wins, workshops and announcements from our own team."
              count={updates.length}
            />
            <div className="rtn-updates">
              {updates.map((u) => (
                <article key={u.id} className="rtn-update">
                  <Cover src={u.image} alt={u.title} className="rtn-update__img" />
                  <div className="rtn-update__date" aria-hidden="true">
                    <strong>{u.day}</strong>
                    <span>{u.month}</span>
                  </div>
                  <div className="rtn-update__body">
                    <Tag category={u.category}>{u.kind}</Tag>
                    <h3>{u.title}</h3>
                    <p>{u.excerpt}</p>
                    <a
                      className="rtn-btn rtn-btn--primary"
                      href={u.href || "#"}
                      onClick={(e) => {
                        if (!u.href) e.preventDefault();
                      }}
                    >
                      {u.cta}
                      {Icon.arrow}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ----------------------- INDUSTRY INSIGHTS ---------------------- */}
        {insights.length > 0 && (
          <section className="rtn-section" aria-labelledby="rtn-insights">
            <SectionHead
              title="Industry Insights"
              subtitle="Careers, funding and big moves across the tech world."
              count={insights.length}
            />
            <div className="rtn-insights">
              {insights.map((a) => (
                <article key={a.id} className="rtn-insight">
                  <div className="rtn-insight__text">
                    <div className="rtn-insight__top">
                      <Tag category={a.category} />
                      <Meta date={a.date} readTime={a.readTime} />
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                    <ReadLink href={a.href} />
                  </div>
                  <Cover src={a.image} alt={a.title} className="rtn-insight__img" />
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ------------------------- NEWSLETTER --------------------------- */}
        <section className="rtn-newsletter" aria-labelledby="rtn-news-title">
          <div className="rtn-newsletter__copy">
            <span className="rtn-newsletter__icon">{Icon.mail}</span>
            <h2 id="rtn-news-title">Stay Updated with Tech Trends</h2>
            <p>
              Subscribe to our newsletter and never miss the latest tech news and events.
            </p>
          </div>
          <form className="rtn-newsletter__form" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="rtn-email">Email address</label>
            <div className="rtn-newsletter__row">
              <input
                id="rtn-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribe.state !== "idle") setSubscribe({ state: "idle", message: "" });
                }}
                aria-invalid={subscribe.state === "error"}
                aria-describedby="rtn-email-msg"
              />
              <button type="submit" className="rtn-btn rtn-btn--light">
                Subscribe
              </button>
            </div>
            <p
              id="rtn-email-msg"
              role="status"
              className={`rtn-newsletter__msg ${subscribe.state !== "idle" ? `is-${subscribe.state}` : ""}`}
            >
              {subscribe.message}
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
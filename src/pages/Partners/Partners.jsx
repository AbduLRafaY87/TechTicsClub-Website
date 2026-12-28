import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./Partners.css";

/* -------------------------------------------------------------------------- */
/*  DATA – add `logo` ("/partners/techcorp.svg") and `href` per partner.      */
/*  Without a logo, a clean monogram tile is generated from the name.         */
/* -------------------------------------------------------------------------- */

const BENEFITS = [
  { icon: "users", title: "Access to talent", desc: "Connect with a diverse pool of talented students and graduates skilled in various technological domains." },
  { icon: "network", title: "Networking opportunities", desc: "Connect with other industry leaders, academic institutions, and technology enthusiasts." },
  { icon: "bulb", title: "Innovation collaboration", desc: "Collaborate on innovative projects and research initiatives that address real-world challenges." },
  { icon: "mega", title: "Brand visibility", desc: "Enhance your brand's visibility among tech-savvy students, educators and industry professionals." },
  { icon: "book", title: "Educational resources", desc: "Gain access to educational content, workshops and training programs for your organization." },
  { icon: "rocket", title: "Strategic growth", desc: "Accelerate your organization's growth through strategic collaborations and knowledge sharing." },
];

const STATS = [
  { value: 45, suffix: "+", label: "Industry partners" },
  { value: 20, suffix: "+", label: "Academic institutions" },
  { value: 120, suffix: "+", label: "Collaborative projects" },
  { value: 5000, suffix: "+", label: "Students impacted" },
];

const PARTNERS = [
  { id: "p1", type: "Industry", name: "TechCorp", desc: "A leading technology corporation that specializes in software development, cloud computing, and artificial intelligence solutions.", tags: ["Software", "AI", "Cloud"] },
  { id: "p2", type: "Industry", name: "RoboInnovate", desc: "A robotics company focused on developing cutting-edge robotics solutions for industrial automation and educational purposes.", tags: ["Robotics", "Automation", "Engineering"] },
  { id: "p3", type: "Industry", name: "DataVision", desc: "A data analytics company that provides advanced analytics solutions, machine learning services, and data visualization tools.", tags: ["Data Analytics", "Machine Learning", "Visualization"] },
  { id: "p4", type: "Industry", name: "IoTSmart", desc: "An IoT company that designs and implements smart systems for homes, businesses, and industrial applications.", tags: ["IoT", "Smart Systems", "Connected Devices"] },
  { id: "p5", type: "Industry", name: "CircuitLabs", desc: "An electronics manufacturing company specializing in circuit design, PCB development, and embedded systems.", tags: ["Electronics", "PCB Design", "Embedded Systems"] },
  { id: "p6", type: "Industry", name: "VRTech", desc: "A company focused on virtual and augmented reality solutions for education, training, and entertainment applications.", tags: ["VR", "AR", "Immersive Tech"] },
  { id: "p7", type: "Academic", name: "Tech University", desc: "A leading university known for its strong engineering, computer science, and technology programs.", tags: ["Engineering", "Computer Science", "Research"] },
  { id: "p8", type: "Academic", name: "Innovation Institute", desc: "A research-focused institution dedicated to fostering innovation and technological advancement.", tags: ["Research", "Innovation", "Technology"] },
  { id: "p9", type: "Academic", name: "STEM Academy", desc: "An educational institution focused on STEM education and preparing students for careers in technology.", tags: ["STEM", "Education", "Training"] },
];

const SPONSORS = Array.from({ length: 8 }, (_, i) => ({ id: `s${i + 1}`, name: `Sponsor ${i + 1}` }));

const TESTIMONIALS = [
  { name: "David Kim", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80", role: "CTO, TechCorp", quote: "Our partnership with EduVision has been incredibly valuable. We've been able to collaborate on cutting-edge research projects and connect with talented students who have brought fresh perspectives to our organization." },
  { name: "Dr. Sarah Chen", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80", role: "Dean, Tech University", quote: "EduVision has been an exceptional partner in our educational initiatives. The collaboration has helped us enhance our curriculum and provide our students with valuable industry connections and practical experiences." },
  { name: "Michael Johnson", photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=100&h=100&q=80", role: "Marketing Director, IoTSmart", quote: "Our sponsorship of EduVision has provided excellent visibility for our brand among the tech community. The events and programs they organize have consistently delivered high value and meaningful engagement." },
  { name: "Emily Rodriguez", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&h=100&q=80", role: "Lead Engineer, RoboInnovate", quote: "The collaborative projects we've undertaken with EduVision have yielded innovative solutions that have significantly impacted our product development. The fresh ideas and enthusiasm of the students have been invaluable." },
];

/* -------------------------------------------------------------------------- */
/*  Icons + helpers                                                           */
/* -------------------------------------------------------------------------- */

const P = {
  users: "M4 19v-1a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v1M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 5.2a3 3 0 0 1 0 5.6M20 19v-1a4 4 0 0 0-2.5-3.7",
  network: "M9 4h6v5H9ZM3 15h6v5H3ZM15 15h6v5h-6ZM12 9v3M6 15v-3h12v3",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z",
  mega: "M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1ZM17 9a4 4 0 0 1 0 6",
  book: "M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15ZM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7h6M9 11h4",
  rocket: "M5 19c0-3 1-4 3-4l-1-3c3-6 7-8 12-8 0 5-2 9-8 12l-3-1c0 2-1 3-3 4ZM15 9h.01",
  arrow: "M5 12h14M13 6l6 6-6 6",
  ext: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.5-3.5",
  close: "M6 6l12 12M18 6 6 18",
  quote: "M10 6H5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3c0 2-1 3-3 4v2c4-.5 7-3 7-8V8a2 2 0 0 0-2-2Zm11 0h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3c0 2-1 3-3 4v2c4-.5 7-3 7-8V8a2 2 0 0 0-2-2Z",
};

function Icon({ name, size = 22, fill = "none" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={fill} stroke="currentColor" strokeWidth={fill === "none" ? 1.9 : 0} strokeLinecap="round" strokeLinejoin="round">
      <path d={P[name]} />
    </svg>
  );
}

const initials = (n) =>
  n.replace(/^Dr\.\s*/, "").split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/* stable hue from a string so each partner keeps its colour */
const hueOf = (s) => {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
};

function Logo({ partner, size = "md" }) {
  const [failed, setFailed] = useState(false);
  const h = hueOf(partner.name);
  if (partner.logo && !failed)
    return (
      <span className={`prt-logo prt-logo--${size} prt-logo--img`}>
        <img src={partner.logo} alt={`${partner.name} logo`} onError={() => setFailed(true)} />
      </span>
    );
  return (
    <span
      className={`prt-logo prt-logo--${size}`}
      style={{ "--h": h }}
      role="img"
      aria-label={`${partner.name} logo placeholder`}
    >
      {initials(partner.name)}
    </span>
  );
}

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setN(value);
      return undefined;
    }
    let raf;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / 1400, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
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

/* -------------------------------------------------------------------------- */
/*  "Become a Partner" dialog                                                 */
/* -------------------------------------------------------------------------- */

function PartnerDialog({ open, onClose }) {
  const closeRef = useRef(null);
  const empty = { org: "", name: "", email: "", type: "Industry", message: "" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setForm(empty);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose]);

  if (!open) return null;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.org.trim().length < 2) next.org = "Enter your organization's name.";
    if (form.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    // TODO: POST `form` to your backend / email service here.
    setDone(true);
  };

  return (
    <div className="prt-modal" role="dialog" aria-modal="true" aria-labelledby="prt-dlg-title" onClick={onClose}>
      <div className="prt-dialog" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="prt-dialog__close" onClick={onClose} aria-label="Close">
          <Icon name="close" size={20} />
        </button>

        {done ? (
          <div className="prt-dialog__done">
            <span className="prt-dialog__check" aria-hidden="true">✓</span>
            <h2 id="prt-dlg-title">Thanks, {form.name.split(" ")[0]}</h2>
            <p>
              We've received the request from <strong>{form.org}</strong>. Our partnerships team
              will reach out at <strong>{form.email}</strong> shortly.
            </p>
            <button type="button" className="prt-btn prt-btn--primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="prt-dlg-title">Become a Partner</h2>
            <p className="prt-dialog__sub">Tell us a little about your organization and how you'd like to collaborate.</p>

            <label htmlFor="prt-org">Organization</label>
            <input id="prt-org" value={form.org} onChange={set("org")} aria-invalid={!!errors.org} autoComplete="organization" />
            {errors.org && <span className="prt-error">{errors.org}</span>}

            <div className="prt-dialog__row">
              <div>
                <label htmlFor="prt-name">Your name</label>
                <input id="prt-name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} autoComplete="name" />
                {errors.name && <span className="prt-error">{errors.name}</span>}
              </div>
              <div>
                <label htmlFor="prt-email">Work email</label>
                <input id="prt-email" type="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} autoComplete="email" />
                {errors.email && <span className="prt-error">{errors.email}</span>}
              </div>
            </div>

            <fieldset>
              <legend>Partner type</legend>
              {["Industry", "Academic", "Sponsor"].map((t) => (
                <label key={t} className={`prt-radio ${form.type === t ? "is-on" : ""}`}>
                  <input type="radio" name="prt-type" checked={form.type === t} onChange={() => setForm({ ...form, type: t })} />
                  {t}
                </label>
              ))}
            </fieldset>

            <label htmlFor="prt-msg">How would you like to collaborate? <small>(optional)</small></label>
            <textarea id="prt-msg" rows="3" value={form.message} onChange={set("message")} />

            <button type="submit" className="prt-btn prt-btn--primary prt-btn--block">
              Send request <Icon name="arrow" size={18} />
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

export default function Partners() {
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);

  const openDialog = () => setDialog(true);
  const closeDialog = useCallback(() => setDialog(false), []);

  const counts = useMemo(
    () => ({
      All: PARTNERS.length,
      Industry: PARTNERS.filter((p) => p.type === "Industry").length,
      Academic: PARTNERS.filter((p) => p.type === "Academic").length,
    }),
    []
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTNERS.filter(
      (p) =>
        (tab === "All" || p.type === tab) &&
        (!q || `${p.name} ${p.desc} ${p.tags.join(" ")}`.toLowerCase().includes(q))
    );
  }, [tab, query]);

  return (
    <main className="prt">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="prt-hero">
        <div className="prt-hero__glow" aria-hidden="true" />
        <div className="prt-container prt-hero__inner">
          <h1>Our partners</h1>
          <p>
            Collaborating with industry leaders, academic institutions, and organizations to drive
            innovation and create opportunities for our community.
          </p>
          <button type="button" className="prt-btn prt-btn--primary prt-btn--lg" onClick={openDialog}>
            Become a Partner <Icon name="arrow" size={18} />
          </button>
        </div>
      </section>

      {/* ----------------------------- STATS ------------------------------ */}
      <section className="prt-container prt-stats" aria-label="Partnership impact">
        <dl>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------------------- BENEFITS ---------------------------- */}
      <section className="prt-container prt-section" aria-labelledby="prt-benefits">
        <header className="prt-head">
          <h2 id="prt-benefits">Partnership Benefits</h2>
          <p>Six ways a partnership with TechTics Club pays off.</p>
        </header>
        <div className="prt-benefits">
          {BENEFITS.map((b) => (
            <article key={b.title} className="prt-benefit">
              <span className="prt-benefit__icon"><Icon name={b.icon} size={24} /></span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------------------- DIRECTORY --------------------------- */}
      <section className="prt-band" aria-labelledby="prt-directory">
        <div className="prt-container">
          <header className="prt-head prt-head--row">
            <div>
              <h2 id="prt-directory">Our network</h2>
              <p>Industry and academic partners who help us teach, build and research.</p>
            </div>
            <div className="prt-tools">
              <div className="prt-tabs" role="group" aria-label="Partner type">
                {["All", "Industry", "Academic"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={tab === t ? "is-active" : ""}
                    aria-pressed={tab === t}
                    onClick={() => setTab(t)}
                  >
                    {t} <span>{counts[t]}</span>
                  </button>
                ))}
              </div>
              <label className="prt-search">
                <Icon name="search" size={18} />
                <input
                  type="search"
                  placeholder="Search partners or focus areas"
                  aria-label="Search partners"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            </div>
          </header>

          {list.length === 0 ? (
            <div className="prt-empty" role="status">
              <h3>No partners match</h3>
              <p>Try another keyword, such as “robotics” or “research”.</p>
              <button type="button" className="prt-btn prt-btn--dark" onClick={() => { setQuery(""); setTab("All"); }}>
                Reset
              </button>
            </div>
          ) : (
            <div className="prt-grid">
              {list.map((p) => (
                <article key={p.id} className="prt-card" style={{ "--h": hueOf(p.name) }}>
                  <div className="prt-card__top">
                    <Logo partner={p} />
                    <span className={`prt-type prt-type--${p.type.toLowerCase()}`}>{p.type}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <ul className="prt-tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a
                    className="prt-visit"
                    href={p.href || "#"}
                    target={p.href ? "_blank" : undefined}
                    rel={p.href ? "noopener noreferrer" : undefined}
                    onClick={(e) => !p.href && e.preventDefault()}
                  >
                    Visit partner <Icon name="ext" size={16} />
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ----------------------------- SPONSORS --------------------------- */}
      <section className="prt-container prt-section" aria-labelledby="prt-sponsors">
        <header className="prt-head prt-head--center">
          <h2 id="prt-sponsors">Our sponsors</h2>
          <p>Their support makes RoboFest, workshops and community programs possible.</p>
        </header>
        <ul className="prt-sponsors">
          {SPONSORS.map((s) => (
            <li key={s.id}>
              <Logo partner={s} size="sm" />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
        <p className="prt-sponsors__cta">
          Want your logo here?{" "}
          <button type="button" onClick={openDialog}>Become a sponsor</button>
        </p>
      </section>

      {/* --------------------------- TESTIMONIALS ------------------------- */}
      <section className="prt-voices-wrap" aria-labelledby="prt-voices">
        <div className="prt-container">
          <header className="prt-head prt-head--center">
            <h2 id="prt-voices">Partner Testimonials</h2>
          </header>
          <div className="prt-voices">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="prt-voice">
                <span className="prt-voice__mark"><Icon name="quote" size={30} fill="currentColor" /></span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <img className="prt-avatar" src={t.photo} alt="" loading="lazy" />
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------ */}
      <section className="prt-cta">
        <div className="prt-container prt-cta__inner">
          <h2>Become Our Partner</h2>
          <p>
            Join our growing network of partners and collaborators to drive innovation,
            create opportunities, and make a positive impact in the tech community.
          </p>
          <button type="button" className="prt-btn prt-btn--light prt-btn--lg" onClick={openDialog}>
            Partner with us <Icon name="arrow" size={18} />
          </button>
        </div>
      </section>

      <PartnerDialog open={dialog} onClose={closeDialog} />
    </main>
  );
}
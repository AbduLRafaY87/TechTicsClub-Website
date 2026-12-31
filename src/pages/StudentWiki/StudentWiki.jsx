import { useEffect } from "react";
import "./StudentWiki.css";
import { pilotProjects, featuredProjects } from "../../data/projects";

const PROJECTS = [
  ...pilotProjects.map((p) => ({
    key: p.id,
    title: p.name,
    label: p.school || "Student project",
    text: p.description,
    team: [p.teamName, p.members.join(", ")].filter(Boolean).join(": "),
    tags: p.tech,
    image: p.prototypeImage,
    imagePosition: p.imagePosition,
    driveUrl: p.driveUrl,
  })),
  ...featuredProjects.map((p) => ({
    key: p.title,
    title: p.title,
    label: `${p.status} · ${p.year}`,
    text: p.desc,
    team: p.team,
    tags: p.points,
    image: p.image,
    driveUrl: p.driveUrl,
  })),
];

const CATEGORIES = [
  { id: "programming", icon: "code", name: "Programming & Development", hue: "#6c4cf1", desc: "Articles covering various programming languages, frameworks, development methodologies, and best practices." },
  { id: "robotics", icon: "robot", name: "Robotics & Automation", hue: "#e4572e", desc: "Knowledge base on robotics principles, automation technologies, control systems, and practical applications." },
  { id: "ai", icon: "brain", name: "AI & Machine Learning", hue: "#0e9f7e", desc: "Articles on artificial intelligence concepts, machine learning algorithms, neural networks, and practical implementations." },
  { id: "electronics", icon: "chip", name: "Electronics & Circuits", hue: "#d99a06", desc: "Knowledge base on electronic components, circuit design, PCB layout, and embedded systems development." },
  { id: "iot", icon: "network", name: "IoT & Connected Systems", hue: "#0b7fab", desc: "Articles on Internet of Things technologies, connected devices, smart systems, and IoT applications." },
  { id: "3d", icon: "cube", name: "3D Modeling & Printing", hue: "#d6409f", desc: "Knowledge base on 3D modeling techniques, design principles, 3D printing technologies, and applications." },
];

const WAYS = [
  { title: "Write new articles on technical topics", desc: "Share what you've learned on technical topics." },
  { title: "Edit and improve existing content", desc: "Edit for clarity, accuracy and structure." },
  { title: "Add diagrams, code examples, and illustrations", desc: "Examples and illustrations make ideas stick." },
  { title: "Review and verify technical information", desc: "Help verify information before it's published." },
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

export default function StudentWiki() {
  // open at the projects when arriving from the R&D page
  useEffect(() => {
    if (window.location.hash === "#projects") {
      document.getElementById("projects")?.scrollIntoView();
    }
  }, []);

  return (
    <main className="wik">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="wik-hero">
        <div className="wik-hero__glow" aria-hidden="true" />
        <div className="wik-container wik-hero__inner">
          <h1>Student Wiki</h1>
          <p>
            A collaborative knowledge base created by students, for students. Explore, learn, and
            contribute to our growing repository of technical knowledge.
          </p>
          <a className="wik-btn wik-btn--primary wik-btn--lg" href="#projects">
            Start Exploring <Icon name="arrow" size={18} />
          </a>
        </div>
      </section>

      {/* --------------------------- CATEGORIES --------------------------- */}
      <section className="wik-container wik-categories" aria-labelledby="wik-cats">
        <header className="wik-head">
          <h2 id="wik-cats">Wiki Categories</h2>
        </header>
        <div className="wik-cats">
          {CATEGORIES.map((c) => (
            <article key={c.id} className="wik-cat" style={{ "--hue": c.hue }}>
              <span className="wik-cat__top">
                <span className="wik-cat__icon"><Icon name={c.icon} size={24} /></span>
              </span>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------------------- PROJECTS ---------------------------- */}
      <section className="wik-container wik-section wik-projects" id="projects" aria-labelledby="wik-proj">
        <h2 id="wik-proj">Student Projects</h2>
        <div className="wik-projects__grid">
          {PROJECTS.map((p) => (
            <article className="wik-project" key={p.key}>
              {p.image ? (
                <img src={p.image} alt={p.title} loading="lazy" style={{ objectPosition: p.imagePosition }} />
              ) : (
                <div className="wik-project__ph">Image coming soon</div>
              )}
              <small>{p.label}</small>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.tags.length > 0 && (
                <ul>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {p.team && <small>{p.team}</small>}
              {p.driveUrl ? (
                <a className="wik-project__btn" href={p.driveUrl} target="_blank" rel="noreferrer">
                  View on Drive
                </a>
              ) : (
                <button className="wik-project__btn" type="button" disabled title="Drive link coming soon">
                  View on Drive
                </button>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* --------------------------- CONTRIBUTE --------------------------- */}
      <section className="wik-container wik-section wik-contribute" aria-labelledby="wik-contribute">
        <div className="wik-contribute__copy">
          <h2 id="wik-contribute">Contribute to the Wiki</h2>
          <p>
            Share your knowledge and expertise with the community by contributing to our student wiki.
            Write new articles, edit existing content, or suggest improvements to help build a
            comprehensive knowledge base.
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
          <a
            className="wik-btn wik-btn--primary wik-btn--lg"
            href="mailto:info@techticsclub.com?subject=Student%20Wiki%20contribution"
          >
            Start Contributing <Icon name="arrow" size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
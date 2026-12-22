import { useState } from 'react'
import './ResearchAndDevelopment.css'

// TODO: Replace these placeholder URLs and image paths with your actual assets
const AIRSC_FORM_URL = 'https://forms.gle/your-airsc-registration-form'
const STUDENT_WIKI_URL = 'https://wiki.techticsclub.com' // Student project upload & archive wiki
const COORDINATOR_PHOTO_URL = '/images/miss.jfif'

// ---------------------------------------------------------------------------
// AIRSC 2026 PILOT PROJECTS
// Edit this list to add or update a team. Every field except name, icon,
// color, school, status and description is optional: empty fields are hidden.
//  - problem:  one or two sentences on the real-world problem (from proposal)
//  - tech:     short chips, e.g. 'Arduino Uno', 'RFID', 'Computer vision'
//  - results:  short chips for measured outcomes, e.g. '92% accuracy'
//  - status:   'demo' (Demo-ready) or 'proto' (Prototype)
//  - images:   save files in /public/images/airsc/ then set the path, e.g.
//              prototypeImage: '/images/airsc/drytechai-prototype.jpg'
//              teamImage:      '/images/airsc/drytechai-team.jpg'
//              (leave '' and a neat placeholder is shown instead)
//  - teamName: optional, e.g. 'Team AI Creators'
//  - demoUrl (hosted app), paperUrl (research paper PDF), driveUrl (files)
// ---------------------------------------------------------------------------
const pilotProjects = [
  {
    id: 'sehattrackai',
    name: 'Sehat Track AI',
    icon: '📏',
    color: '#2ec4b6',
    school: 'IISAR Foundation Higher Secondary School',
    problem: '',
    description:
      'Tracks growing kids’ health records, supports health workers, and gives full analysis and tips for weak or malnourished children.',
    tech: ['Health records', 'Growth tracking', 'AI analysis'],
    results: [],
    members: ['Maryam Nasir', 'Uzair Ahmed', 'Abeeha Ghouri'],
    status: 'demo',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'drytechai',
    name: 'DryTech AI',
    icon: '🌬️',
    color: '#ff9f1c',
    school: 'IISAR Foundation Higher Secondary School',
    problem: '',
    description:
      'A low-cost, AI-based smart dehydrator that keeps drying hygienic and controlled in any weather. Built for home-based small entrepreneurs.',
    tech: ['Smart dehydrator', 'AI control', 'Low-cost'],
    results: [],
    members: ['Hunain', 'Jasim', 'Ibrahim'],
    status: 'demo',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'foodiqai',
    name: 'FoodIQ AI',
    icon: '🥗',
    color: '#8ac926',
    school: 'IISAR Foundation Higher Secondary School',
    problem: '',
    description:
      'A smart food monitoring system that watches your fridge, pantry and ready-to-eat food, tracks eating patterns, suggests healthy hassle-free recipes and sends alerts.',
    tech: ['Spoilage sensors', 'Keypad + LCD', 'Recipe suggestions', 'Alerts'],
    results: [],
    teamName: 'Team AI Creators',
    members: ['M. Ahmed', 'M. Affan', 'M. Taqi'],
    status: 'demo',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'ecoguardai',
    name: 'EcoGuard AI',
    icon: '🦟',
    color: '#3a86ff',
    school: 'IISAR Foundation Higher Secondary School',
    problem: '',
    description:
      'An AI-based dengue and malaria prevention and care system. It detects mosquitoes and stagnant water, sends alerts, and shows nearby hospitals and pharmacies.',
    tech: ['Mosquito detection', 'Stagnant water', 'Alerts', 'Hospital finder'],
    results: [],
    members: ['Noorah', 'Shifa', 'Ayesha'],
    status: 'demo',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'sentinelai',
    name: 'Sentinel AI',
    icon: '📦',
    color: '#ff4d6d',
    school: 'IISAR Foundation Higher Secondary School',
    problem: '',
    description:
      'A smart belongings reminder box. An AI camera detects and tags newly bought items, while an RFID sensor and limit switch track them and remind you about misplaced things.',
    tech: ['AI camera', 'RFID', 'Limit switch', 'Reminders'],
    results: [],
    members: ['Syed Shafay Bin Danish', 'S.M. Ebad Haider', 'S. Amna Batool'],
    status: 'demo',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'carevault',
    name: 'Smart Lock Medicine Reminder Box',
    icon: '💊',
    color: '#9b5de5',
    school: 'Endeavours Academy',
    problem: '',
    description:
      'A smart-lock medicine box that keeps medicines secured and reminds users when it is time to take them, working together with the CareVault app.',
    tech: ['Arduino Uno', 'Keypad', 'LCD', 'Buzzer', 'Solenoid lock', 'CareVault app'],
    results: [],
    members: [],
    status: 'proto',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'smart-spice-rotator',
    name: 'Smart Spice Rotator',
    icon: '\u{1f336}\ufe0f',
    color: '#e76f51',
    school: '',
    problem: '',
    description: 'A smart rotator designed to help organize and access spices.',
    tech: [],
    results: [],
    members: ['M. Wassey'],
    status: '',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'autonomous-waste-segregating-robotic-arm',
    name: 'Autonomous Waste Segregating Robotic Arm',
    icon: '\u{1f916}',
    color: '#2a9d8f',
    school: '',
    problem: '',
    description: 'An autonomous robotic arm designed to separate waste into categories.',
    tech: [],
    results: [],
    members: ['S.M. Zayan Sheraz', 'S.M. Muneeb Sheraz'],
    status: '',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
  {
    id: 'smart-anxiety-diffuser',
    name: 'Smart Anxiety Diffuser',
    icon: '\u{1f33f}',
    color: '#8e7dbe',
    school: '',
    problem: '',
    description: 'A smart diffuser designed to support a calming environment.',
    tech: [],
    results: [],
    members: ['Wali Muhammed', 'S.M. Hunain Alam'],
    status: '',
    prototypeImage: '',
    teamImage: '',
    demoUrl: '',
    driveUrl: '',
    paperUrl: '',
  },
]

const projectFilters = [
  { key: 'all', label: 'All' },
  { key: 'demo', label: 'Demo-ready' },
  { key: 'proto', label: 'Prototype' },
]

const pilotStats = [
  { value: pilotProjects.length, label: 'teams' },
  { value: new Set(pilotProjects.map((p) => p.school).filter(Boolean)).size, label: 'schools' },
  { value: pilotProjects.filter((p) => p.status === 'demo').length, label: 'demo-ready' },
]

const getInitials = (name) =>
  name
    .replace(/\./g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

const galleryItems = [
  {
    id: '01',
    title: 'Robotics & Hardware Prototyping',
    caption: 'Students building and testing sensor-driven systems during lab sessions.',
    imageUrl: '', // e.g., '/images/airsc-robotics.jpg'
  },
  {
    id: '02',
    title: 'AI & Machine Learning Workshops',
    caption: 'Weekly live mentorship sessions guiding teams from dataset to model.',
    imageUrl: '', // e.g., '/images/airsc-ai-workshop.jpg'
  },
  {
    id: '03',
    title: 'Peer Review & Research Writing',
    caption: 'Documenting experimental results into structured student research papers.',
    imageUrl: '', // e.g., '/images/airsc-research.jpg'
  },
  {
    id: '04',
    title: 'National Conference Showcase',
    caption: 'Live demonstrations before industry judges, sponsors, and educators.',
    imageUrl: '', // e.g., '/images/airsc-showcase.jpg'
  },
]

const pillars = [
  {
    number: '01',
    name: 'Think',
    title: 'Start with a real question',
    description:
      'Identify a real-world problem, explore an AI or robotics approach, and shape it into a focused, measurable research question.',
  },
  {
    number: '02',
    name: 'Build',
    title: 'Make it work',
    description:
      'Develop and test a functional hardware or software prototype. Teams iterate, troubleshoot, and demonstrate their work live.',
  },
  {
    number: '03',
    name: 'Write',
    title: 'Document the research',
    description:
      'Turn the process and results into a mini research paper using an internationally recognized format.',
  },
  {
    number: '04',
    name: 'Show',
    title: 'Share it with the world',
    description:
      'Present at a national student conference and preserve the finished work in the permanent AIRSC Student Wiki.',
  },
]

const roadmap = [
  {
    number: '01',
    period: 'Month 1',
    title: 'Register & approve',
    description:
      'Schools confirm participation via the AIRSC registration form, submit team rosters, and scope project themes. TechTics Club assigns mentors.',
  },
  {
    number: '02',
    period: 'Months 2–4',
    title: 'Build & iterate',
    description:
      'Teams receive weekly live mentoring, technical feedback, and peer review as they move from an idea to a working prototype.',
  },
  {
    number: '03',
    period: 'Month 5',
    title: 'Upload to Student Wiki',
    description:
      'Teams upload their research paper, prototype documentation, source code, and supporting media to the AIRSC Student Wiki for review.',
  },
  {
    number: '04',
    period: 'Two weeks',
    title: 'Independent review',
    description:
      'TechTics researchers and external industry judges conduct a structured, confidential blind review against clear rubrics.',
  },
  {
    number: '05',
    period: 'One day',
    title: 'Conference & awards',
    description:
      'Teams present to judges, sponsors, and a live audience. Best Paper Awards, scholarships, and certificates are presented.',
  },
]

const schoolBenefits = [
  'Zero participation or registration fees for schools and students',
  'National conference access for all team members',
  'Expert technical review of papers and prototypes',
  'Official participation certificates for every student',
  'A permanent entry on the AIRSC Student Wiki for the school',
  'Five months of live mentoring from AI and robotics practitioners',
]

const sponsorBenefits = [
  ['Brand visibility', '  Logo placement across physical and digital program materials.'],
  ['Lasting recognition', 'Permanent sponsor credit in the AIRSC Student Wiki & Library.'],
  ['Named awards', 'Sponsor-named awards and recognition at the conference.'],
  ['Talent access', 'Early access to high-performing student innovators for internships and hiring.'],
  ['Media reach', 'Recognition in program press releases and social media campaigns.'],
]

const deliverables = [
  {
    number: '01',
    title: 'A working prototype',
    detail:
      'A tested AI or robotics project, developed through iteration and demonstrated live.',
  },
  {
    number: '02',
    title: 'A research paper',
    detail:
      'A student-authored paper that records the research question, process, and results.',
  },
  {
    number: '03',
    title: 'A Student Wiki publication',
    detail:
      'A permanent public wiki page with uploaded code, diagrams, data, prototype photos, and a comprehensive README.',
  },
  {
    number: '04',
    title: 'Recognition & opportunity',
    detail:
      'Certificates for every participant, with awards, scholarships, and internship pathways for top work.',
  },
]

function ProjectImage({ src, alt, className, fallback }) {
  const [failedSrc, setFailedSrc] = useState('')
  if (!src || failedSrc === src) return fallback
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  )
}

function ResearchAndDevelopment() {
  const [projectFilter, setProjectFilter] = useState('all')
  const visibleProjects = pilotProjects.filter(
    (project) => projectFilter === 'all' || project.status === projectFilter,
  )

  return (
    <main className="airsc-page">
      <section className="airsc-hero" id="overview">
        <div className="airsc-hero__glow" aria-hidden="true" />
        <div className="airsc-container airsc-hero__content">
          <p className="airsc-eyebrow">
            A TechTics Club initiative · 2026
          </p>
          <p className="airsc-hero__wordmark">AIRSC</p>
          <h1>Artificial Intelligence &amp; Robotics Student Conference</h1>
          <p className="airsc-hero__summary">
            A five-month, zero-fee research-to-prototype journey helping
            students turn bold questions into work that matters.
          </p>
          <div className="airsc-hero__actions">
            <a
              className="airsc-button airsc-button--gold"
              href={AIRSC_FORM_URL}
              target="_blank"
              rel="noreferrer"
            >
              Register via AIRSC Form <span aria-hidden="true">↗</span>
            </a>
            <a
              className="airsc-button airsc-button--outline"
              href={STUDENT_WIKI_URL}
              target="_blank"
              rel="noreferrer"
            >
              Student Wiki <span aria-hidden="true">↗</span>
            </a>
            <a className="airsc-button airsc-button--ghost" href="#journey">
              Explore the journey <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="airsc-hero__note">
            100% free for schools &amp; students · Open to collaborators and sponsors
          </p>
        </div>
        <div className="airsc-hero__orb airsc-hero__orb--one" aria-hidden="true" />
        <div className="airsc-hero__orb airsc-hero__orb--two" aria-hidden="true" />
      </section>

      <section className="airsc-facts" aria-label="AIRSC at a glance">
        <div className="airsc-container airsc-facts__grid">
          <div className="airsc-fact">
            <span className="airsc-fact__value">05</span>
            <span className="airsc-fact__label">months of mentorship</span>
          </div>
          <div className="airsc-fact">
            <span className="airsc-fact__value">1–2</span>
            <span className="airsc-fact__label">teams per school</span>
          </div>
          <div className="airsc-fact">
            <span className="airsc-fact__value">Free (Rs 0)</span>
            <span className="airsc-fact__label">no participation fee</span>
          </div>
          <div className="airsc-fact">
            <span className="airsc-fact__value">100%</span>
            <span className="airsc-fact__label">non-profit initiative</span>
          </div>
        </div>
      </section>

      <div className="airsc-container">
        <nav className="airsc-toc" aria-label="On this page">
          <span className="airsc-toc__label">Explore AIRSC</span>
          <a href="#mission">Mission</a>
          <a href="#ecosystem">Partners</a>
          <a href="#outcomes">Student outcomes</a>
          <a href="#projects">Pilot projects</a>
          <a href="#gallery">Gallery</a>
          <a href="#journey">The journey</a>
          <a href="#investment">Participation</a>
          <a href="#ownership">Student ownership</a>
          <a href={STUDENT_WIKI_URL} target="_blank" rel="noreferrer">
            Student Wiki ↗
          </a>
        </nav>

        <section
          className="airsc-section airsc-mission"
          id="mission"
          aria-labelledby="airsc-mission-title"
        >
          <div className="airsc-section-heading">
            <p className="airsc-kicker">01 / The mission</p>
            <h2 id="airsc-mission-title">
              Less theory. More <span>make, test, learn.</span>
            </h2>
            <p>
              AIRSC develops a supervised research culture among young
              students, encourages responsible innovation in AI and robotics,
              and preserves completed work on the Student Wiki for the next
              generation.
            </p>
          </div>

          <div className="airsc-mission__statement">
            <span className="airsc-mission__quote" aria-hidden="true">
              “
            </span>
            <p>
              From a question worth asking to a prototype worth sharing,
              students learn to take an idea all the way to evidence.
            </p>
            <span className="airsc-mission__caption">
              The AIRSC learning loop
            </span>
          </div>

          <div className="airsc-pillar-grid">
            {pillars.map((pillar) => (
              <article className="airsc-pillar" key={pillar.number}>
                <span className="airsc-card-number">{pillar.number}</span>
                <p className="airsc-pillar__name">{pillar.name}</p>
                <h3>{pillar.title}</h3>
                <p className="airsc-pillar__description">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="airsc-section airsc-ecosystem"
          id="ecosystem"
          aria-labelledby="airsc-ecosystem-title"
        >
          <div className="airsc-section-heading airsc-section-heading--split">
            <div>
              <p className="airsc-kicker">02 / The collaboration triangle</p>
              <h2 id="airsc-ecosystem-title">
                Three players. <span>One mission.</span>
              </h2>
            </div>
            <p>
              AIRSC brings together program expertise, school communities, and
              practical support so students can focus on ambitious work.
            </p>
          </div>

          <div className="airsc-ecosystem__grid">
            <article className="airsc-ecosystem-card">
              <span className="airsc-ecosystem-card__role">The leaders</span>
              <h3>TechTics Club</h3>
              <p>
                Program design and lifecycle, real-time evaluation, research
                paper reviews, and long-term hosting of the AIRSC Student Wiki.
              </p>
              <span className="airsc-ecosystem-card__index">01</span>
            </article>
            <article className="airsc-ecosystem-card airsc-ecosystem-card--gold">
              <span className="airsc-ecosystem-card__role">The talent</span>
              <h3>Schools</h3>
              <p>
                Enroll up to two student teams at zero cost, provide lab space,
                and coordinate student schedules.
              </p>
              <span className="airsc-ecosystem-card__index">02</span>
            </article>
            <article className="airsc-ecosystem-card">
              <span className="airsc-ecosystem-card__role">The support</span>
              <h3>Sponsors &amp; collaborators</h3>
              <p>
                Support the program through venue, equipment, incentives, and
                prizes—then connect with the outcomes.
              </p>
              <span className="airsc-ecosystem-card__index">03</span>
            </article>
          </div>

          <div className="airsc-recognition">
            <div className="airsc-recognition__intro">
              <p className="airsc-kicker">For sponsors</p>
              <h3>Visible support. Lasting value.</h3>
            </div>
            <div className="airsc-recognition__items">
              <p>
                <strong>Brand presence</strong> on event materials and student
                wiki entries
              </p>
              <p>
                <strong>Named recognition</strong> in awards and conference
                communications
              </p>
              <p>
                <strong>Talent pipeline</strong> to emerging innovators across
                Pakistan
              </p>
            </div>
          </div>
        </section>

        <section
          className="airsc-section airsc-outcomes"
          id="outcomes"
          aria-labelledby="airsc-outcomes-title"
        >
          <div className="airsc-section-heading airsc-section-heading--split">
            <div>
              <p className="airsc-kicker">03 / Student deliverables &amp; Wiki</p>
              <h2 id="airsc-outcomes-title">
                Leave with more than <span>a certificate.</span>
              </h2>
              <p>
                Every selected project is uploaded to the public AIRSC Student
                Wiki, creating a permanent digital portfolio credited to the
                students behind it.
              </p>
            </div>
            <a
              className="airsc-button airsc-button--navy"
              href={STUDENT_WIKI_URL}
              target="_blank"
              rel="noreferrer"
            >
              Visit Student Wiki <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="airsc-deliverables">
            {deliverables.map((item) => (
              <article className="airsc-deliverable" key={item.number}>
                <span className="airsc-card-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <span className="airsc-deliverable__arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
          <p className="airsc-outcomes__note">
            All student teams upload their source code, documentation, and
            research papers to the{' '}
            <a
              className="airsc-inline-link"
              href={STUDENT_WIKI_URL}
              target="_blank"
              rel="noreferrer"
            >
              AIRSC Student Wiki
            </a>
            . The conference culminates in live presentations, Best Paper
            Awards, and scholarships for top-performing teams.
          </p>
        </section>

        <section
          className="airsc-section airsc-projects"
          id="projects"
          aria-labelledby="airsc-projects-title"
        >
          <div className="airsc-section-heading airsc-section-heading--split">
            <div>
              <p className="airsc-kicker">04 / AIRSC 2026 pilot</p>
              <h2 id="airsc-projects-title">
                Student projects. <span>Real problems.</span>
              </h2>
              <p>
                Teams from the AIRSC 2026 pilot turned everyday problems in
                health, food, safety and home life into working AI and
                electronics prototypes.
              </p>
            </div>
            <div className="airsc-projects__stats">
              {pilotStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="airsc-projects__filters"
            role="group"
            aria-label="Filter teams by stage"
          >
            {projectFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                aria-pressed={projectFilter === filter.key}
                onClick={() => setProjectFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="airsc-projects__grid">
            {visibleProjects.map((project) => (
              <article
                className="airsc-project"
                key={project.id}
                style={{ '--project-color': project.color }}
              >
                <div className="airsc-project__header">
                  <ProjectImage
                    className="airsc-project__photo"
                    src={project.prototypeImage}
                    alt={`${project.name} prototype`}
                    fallback={
                      <div className="airsc-project__placeholder">
                        <span className="airsc-project__icon" aria-hidden="true">
                          {project.icon}
                        </span>
                        <small>Prototype photo coming soon</small>
                      </div>
                    }
                  />
                  <span className="airsc-project__number">
                    {String(pilotProjects.indexOf(project) + 1).padStart(2, '0')}
                  </span>
                  {project.status && (
                    <span
                      className={`airsc-project__status airsc-project__status--${project.status}`}
                    >
                      {project.status === 'demo' ? 'Demo-ready' : 'Prototype'}
                    </span>
                  )}
                </div>

                <div className="airsc-project__body">
                  {project.school && <p className="airsc-project__school">{project.school}</p>}
                  <h3>{project.name}</h3>

                  {project.problem && (
                    <div className="airsc-project__block">
                      <span>The problem</span>
                      <p>{project.problem}</p>
                    </div>
                  )}
                  <div className="airsc-project__block">
                    <span>{project.problem ? 'The solution' : 'What it does'}</span>
                    <p>{project.description}</p>
                  </div>

                  {project.tech.length > 0 && (
                    <ul className="airsc-project__chips" aria-label="Key features">
                      {project.tech.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {project.results && project.results.length > 0 && (
                    <ul
                      className="airsc-project__chips airsc-project__chips--results"
                      aria-label="Results"
                    >
                      {project.results.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {(project.demoUrl || project.paperUrl || project.driveUrl) && (
                    <div className="airsc-project__links">
                      {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noreferrer">
                          Live demo ↗
                        </a>
                      )}
                      {project.paperUrl && (
                        <a href={project.paperUrl} target="_blank" rel="noreferrer">
                          Research paper ↗
                        </a>
                      )}
                      {project.driveUrl && (
                        <a href={project.driveUrl} target="_blank" rel="noreferrer">
                          View project files on Drive ↗
                        </a>
                      )}
                    </div>
                  )}

                  <div className="airsc-project__team">
                    <ProjectImage
                      className="airsc-project__teamphoto"
                      src={project.teamImage}
                      alt={`${project.name} team`}
                      fallback={
                        <span
                          className="airsc-project__teamphoto airsc-project__teamphoto--empty"
                          title="Team photo coming soon"
                        >
                          <span aria-hidden="true">👥</span>
                        </span>
                      }
                    />
                    <div className="airsc-project__teaminfo">
                      <p>
                        <span>{project.teamName || 'Team'}</span>
                        {project.members.length > 0
                          ? project.members.join(', ')
                          : 'Members to be added'}
                      </p>
                      {project.members.length > 0 && (
                        <ul className="airsc-project__avatars" aria-hidden="true">
                          {project.members.map((member) => (
                            <li key={member}>{getInitials(member)}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* NEW: Photo Gallery Section */}
        <section
          className="airsc-section airsc-gallery"
          id="gallery"
          aria-labelledby="airsc-gallery-title"
        >
          <div className="airsc-section-heading airsc-section-heading--split">
            <div>
              <p className="airsc-kicker">05 / Program in action</p>
              <h2 id="airsc-gallery-title">
                Inside the labs &amp; <span>community.</span>
              </h2>
            </div>
            <p>
              Snapshots from student prototyping sessions, mentorship sprints,
              and TechTics Club research initiatives.
            </p>
          </div>

          <div className="airsc-gallery__grid">
            {galleryItems.map((item) => (
              <figure className="airsc-gallery__card" key={item.id}>
                <div className="airsc-gallery__media">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="airsc-gallery__placeholder">
                      <span>PHOTO {item.id}</span>
                      <small>Add image in galleryItems</small>
                    </div>
                  )}
                </div>
                <figcaption className="airsc-gallery__caption">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          className="airsc-section airsc-roadmap"
          id="journey"
          aria-labelledby="airsc-roadmap-title"
        >
          <div className="airsc-section-heading airsc-section-heading--split">
            <div>
              <p className="airsc-kicker">06 / Operational roadmap</p>
              <h2 id="airsc-roadmap-title">
                Five months from <span>idea to impact.</span>
              </h2>
            </div>
            <p>
              A guided program with milestones, weekly mentoring, Student Wiki
              uploads, and a national showcase.
            </p>
          </div>
          <ol className="airsc-timeline">
            {roadmap.map((step) => (
              <li className="airsc-timeline__step" key={step.number}>
                <div className="airsc-timeline__top">
                  <span>{step.number}</span>
                  <span className="airsc-timeline__period">{step.period}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="airsc-section airsc-investment"
          id="investment"
          aria-labelledby="airsc-investment-title"
        >
          <div className="airsc-section-heading">
            <p className="airsc-kicker">07 / Open access &amp; support</p>
            <h2 id="airsc-investment-title">
              100% free. Built to be <span>accessible.</span>
            </h2>
            <p>
              There is no registration or participation fee for schools or
              students. Sponsors and collaborators power the venue, equipment,
              and national showcase.
            </p>
          </div>
          <div className="airsc-investment__grid">
            <article className="airsc-fee-card">
              <div className="airsc-fee-card__header">
                <p className="airsc-kicker">For schools &amp; students</p>
                <span className="airsc-fee-card__tag">Zero fees · All teams</span>
              </div>
              <p className="airsc-fee-card__price">
                <span>Rs</span> 0
              </p>
              <p className="airsc-fee-card__summary">
                Completely free participation for approved school teams.
              </p>
              <h3>What’s included</h3>
              <ul className="airsc-check-list">
                {schoolBenefits.map((benefit) => (
                  <li key={benefit}>
                    <span aria-hidden="true">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="airsc-fee-card__actions">
                <a
                  className="airsc-button airsc-button--navy"
                  href={AIRSC_FORM_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open AIRSC Registration Form <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="airsc-sponsor-card">
              <p className="airsc-kicker">For sponsors &amp; collaborators</p>
              <h3>Back the people building what’s next.</h3>
              <p className="airsc-sponsor-card__intro">
                TechTics Club handles the technical program and keeps AIRSC
                free for students. Sponsor support helps provide venue,
                equipment, and prizes, with visibility across the program.
              </p>
              <ul className="airsc-sponsor-list">
                {sponsorBenefits.map(([title, detail]) => (
                  <li key={title}>
                    <span className="airsc-sponsor-list__dot" aria-hidden="true" />
                    <p>
                      <strong>{title}</strong>
                      {detail}
                    </p>
                  </li>
                ))}
              </ul>
              <a
                className="airsc-text-link"
                href="mailto:techticsclub@gmail.com?subject=AIRSC%202026%20sponsorship"
              >
                Discuss partnership <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </section>

        <section
          className="airsc-ownership"
          id="ownership"
          aria-labelledby="airsc-ownership-title"
        >
          <div className="airsc-ownership__copy">
            <p className="airsc-kicker">08 / Governance · non-negotiable</p>
            <h2 id="airsc-ownership-title">
              Student work. <span>Student-owned.</span>
            </h2>
            <p>
              Students retain 100% ownership of their intellectual property,
              code, research, prototypes, and creative work. TechTics Club is
              the program facilitator and Student Wiki host only; it does not
              claim, license, or commercialize student work.
            </p>
          </div>
          <div className="airsc-ownership__points">
            <article>
              <span>01</span>
              <div>
                <h3>Full attribution</h3>
                <p>
                  Students and assigned mentors are credited in publications,
                  Student Wiki entries, and exhibitions.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Freedom to publish</h3>
                <p>
                  Students may independently submit their research to external
                  journals or conferences without restriction.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          className="airsc-section airsc-values"
          aria-labelledby="airsc-values-title"
        >
          <div className="airsc-section-heading">
            <p className="airsc-kicker">09 / Why partner with AIRSC</p>
            <h2 id="airsc-values-title">
              A legacy that <span>keeps moving.</span>
            </h2>
          </div>
          <div className="airsc-values__grid">
            <article>
              <span className="airsc-values__symbol" aria-hidden="true">↗</span>
              <h3>Pakistan-first platform</h3>
              <p>
                Positioned as a Pakistan-first initiative bringing AI,
                robotics, and research together for school and high-school
                students.
              </p>
            </article>
            <article>
              <span className="airsc-values__symbol" aria-hidden="true">∞</span>
              <h3>Permanent Student Wiki</h3>
              <p>
                The AIRSC Student Wiki keeps uploaded projects publicly
                accessible, searchable, and citable beyond the program itself.
              </p>
            </article>
            <article>
              <span className="airsc-values__symbol" aria-hidden="true">✓</span>
              <h3>Professional standards</h3>
              <p>
                Papers are reviewed against research standards, and prototypes
                are tested against real-world criteria.
              </p>
            </article>
          </div>
        </section>

        <section className="airsc-contact" aria-labelledby="airsc-contact-title">
          <div>
            <p className="airsc-kicker">Ready to build the next generation?</p>
            <h2 id="airsc-contact-title">
              Take the next step <span>with AIRSC.</span>
            </h2>
            <p>
              Register your school team using the AIRSC Form, explore student
              uploads on the Wiki, or reach out to our Program Coordinator.
            </p>
            <div className="airsc-contact__links">
              <a
                className="airsc-button airsc-button--navy"
                href={AIRSC_FORM_URL}
                target="_blank"
                rel="noreferrer"
              >
                AIRSC Registration Form <span aria-hidden="true">↗</span>
              </a>
              <a
                className="airsc-button airsc-button--outline-dark"
                href={STUDENT_WIKI_URL}
                target="_blank"
                rel="noreferrer"
              >
                Student Wiki <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="airsc-contact__details">
            <div className="airsc-coordinator">
              <div className="airsc-coordinator__avatar">
                {COORDINATOR_PHOTO_URL ? (
                  <img
                    src={COORDINATOR_PHOTO_URL}
                    alt="Ms. Durraiyah Muneer, Program Coordinator"
                  />
                ) : (
                  <span aria-hidden="true">DM</span>
                )}
              </div>
              <div>
                <p className="airsc-contact__label">Program Coordinator</p>
                <p className="airsc-contact__name">Ms. Durraiyah Muneer</p>
              </div>
            </div>
            <a href="mailto:techticsclub@gmail.com">techticsclub@gmail.com</a>
            <a href="mailto:research@techticsclub.com">
              research@techticsclub.com
            </a>
          </div>
        </section>
        <p className="airsc-disclaimer">
          TechTics Club is a private organization. AIRSC 2026 is operated as a
          100% non-profit, zero-fee initiative.
        </p>
      </div>
    </main>
  )
}

export default ResearchAndDevelopment

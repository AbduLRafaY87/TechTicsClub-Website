import { Link } from 'react-router-dom'
import './AboutUs.css'

const team = [
  {
    name: 'Kamran Ali',
    role: 'Founder',
    initials: 'KA',
    bio: 'Kamran founded TechTics Club to make structured robotics education accessible to young innovators. He leads a community where students can learn by building, experimenting, and sharing what they discover.',
  },
  {
    name: 'Asil',
    role: 'Co-Founder',
    initials: 'A',
    bio: 'Asil brings a drive for innovation and a belief in the potential of young people. He helps grow a culture of curiosity, creative problem-solving, and hands-on STEM learning.',
  },
]

const milestones = [
  {
    year: '2019',
    title: 'Humble Beginnings',
    description:
      'Founded at the GEARs 19 competition at PAF-KIET, TechTics started as a small group of eight students passionate about robotics and STEM.',
  },
  {
    year: '2023',
    title: 'Remarkable Growth',
    description:
      'RoboFest witnessed remarkable growth, drawing in 10 prestigious institutions and a staggering 700+ students.',
  },
  {
    year: '2024',
    title: 'A Year of Innovation',
    description:
      "Building on the success of last year's event, RoboFest 2024 raised the bar for robotics and STEM education in Pakistan.",
  },
  {
    year: '2026',
    title: 'RoboFest Takes Off',
    description:
      'RoboFest embarked on its first journey, featuring 7 esteemed educational institutions and over 400+ enthusiastic students.',
  },
]

function AboutUs() {
  return (
    <main className="about-page">
      <div className="about-container">
        <section className="about-hero" aria-labelledby="about-title">
          <img
            className="about-hero__image"
            src="https://images.unsplash.com/photo-1581092918056-0c4c3e3a8b6b?auto=format&fit=crop&w=2000&q=85"
            alt=""
          />
          <div className="about-hero__content">
            <p className="about-eyebrow">TechTics Club · Est. 2019</p>
            <h1 id="about-title">Where Technology Meets Robotics</h1>
            <p>
              Bridging the gap between innovation and hands-on learning since
              2019.
            </p>
            <Link className="about-button" to="/contact-us">
              Join Our Community
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <span className="about-hero__grid" aria-hidden="true" />
        </section>

        <section className="about-card about-intro" aria-labelledby="intro-title">
          <div className="about-intro__copy">
            <p className="about-kicker">Our story</p>
            <h2 id="intro-title">Introduction</h2>
            <p>
              TechTics is a fusion of two words: <strong>“Tech”</strong> from
              technology and <strong>“Tics”</strong> from robotics. Our tagline,
              <em> “Where Technology Meets Robotics”</em>, reflects our
              commitment to bridging the gap between innovation and hands-on
              learning.
            </p>
            <p>
              TechTics Club was first pitched as a startup at <strong>SPEC 19</strong>{' '}
              at NED University, where the team secured first position. That
              milestone helped shape a learning-driven community built for
              young innovators.
            </p>
            <p>
              Founded in 2019 through an early competition journey that
              included GEARs 19 at PAF-KIET, TechTics began with eight students.
              Today, the club brings learners together to explore robotics,
              programming, and real-world innovation.
            </p>
          </div>
          <figure className="about-intro__visual">
            <img
              src="https://images.unsplash.com/photo-1561144257-e32e8efc6f29?auto=format&fit=crop&w=1000&q=85"
              alt="A small student-built robot ready for a robotics challenge"
              loading="lazy"
            />
            <figcaption>
              <span className="about-intro__visual-mark" aria-hidden="true">
                ✳
              </span>
              Learning by building, testing, and trying again.
            </figcaption>
          </figure>
        </section>

        <section className="about-card about-team" aria-labelledby="team-title">
          <div className="about-section-heading">
            <p className="about-kicker">The people behind the mission</p>
            <h2 id="team-title">TechTics Team</h2>
            <p>
              A shared belief in practical learning powers everything we build
              together.
            </p>
          </div>
          <div className="about-team__grid">
            {team.map((member, index) => (
              <article className="about-team-card" key={member.name}>
                <div
                  className={`about-team-card__avatar about-team-card__avatar--${index + 1}`}
                  aria-hidden="true"
                >
                  <span>{member.initials}</span>
                  <i />
                </div>
                <h3>{member.name}</h3>
                <p className="about-team-card__role">{member.role}</p>
                <p className="about-team-card__bio">{member.bio}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-card about-journey" aria-labelledby="journey-title">
          <div className="about-section-heading">
            <p className="about-kicker">From eight students to a growing community</p>
            <h2 id="journey-title">Our Journey</h2>
            <p>
              Every milestone is another opportunity to bring robotics and STEM
              within reach of more students.
            </p>
          </div>
          <ol className="about-timeline">
            {milestones.map((milestone, index) => (
              <li className="about-timeline__item" key={milestone.year}>
                <span className="about-timeline__node" aria-hidden="true">
                  <span>0{index + 1}</span>
                </span>
                <div className="about-timeline__content">
                  <p className="about-timeline__year">{milestone.year}</p>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  )
}

export default AboutUs

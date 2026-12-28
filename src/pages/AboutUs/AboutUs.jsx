import { Link } from 'react-router-dom'
import './AboutUs.css'

const team = [
  {
    name: 'Kamran Ali',
    role: 'Founder',
    image: '/images/kamran.jpg',
    bio: 'Kamran Ali, founder of TechTics Club, is passionate about fostering structured robotics education. He aims to empower young innovators and shape the future of robotics. TechTics Club and RoboFest are his brainchildren, driving forces for innovation and growth.',
  },
  {
    name: 'Asil',
    role: 'Co-Founder',
    image: '/images/asil.jpg',
    bio: 'Asil, visionary co-founder of TechTics Club, ignites innovation with his passion and drive. A true pioneer in robotics and STEM education, he inspires excellence and empowers the next generation of leaders.',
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

const stats = [
  { value: '700+', label: 'Young Graduates' },
  { value: '40+', label: 'School Collaborations' },
  { value: '35+', label: 'Competitions participated' },
  { value: '3', label: 'International Collaborators' },
]

const categories = [
  ['Robotics', 'Where students design and control robots on competitive tracks, demonstrating precision and innovation.'],
  ['Programming', 'A platform for young tech minds to showcase their coding and problem-solving abilities.'],
  ['STEM (Now STEAM)', 'For students passionate about creating change through science, technology, engineering, arts, and mathematics-based innovations.'],
  ['E-Gaming', 'Where aspiring gamers compete and demonstrate their competitive gaming excellence.'],
]

const partners = [
  ['MLSC DHA Suffa', '/images/logo/DHA_Suffu.png'],
  ['Robot Academy Berlin', '/images/logo/robot_academy.png'],
  ["Plato's Planet", '/images/logo/platos_planet.png'],
]

function AboutUs() {
  return (
    <main className="about-page">
      <div className="about-container">
        <section className="about-hero" aria-labelledby="about-title">
          <img
            className="about-hero__image"
            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=2000&q=85"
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
              The first time <strong>TechTics Club</strong> was pitched as a
              startup was at <strong>SPEC 19</strong> at{' '}
              <strong>NED University</strong> — where we proudly secured the{' '}
              <strong>First Position</strong>. That milestone became the spark
              that shaped TechTics into a learning-driven community built for
              young innovators.
            </p>
            <p>
              Founded in 2019 through our early competition journey (including
              GEARs 19 at PAF-KIET), TechTics began as a small batch of just
              eight students. Today, we’ve grown into a thriving STEM and
              Robotics community with hundreds of learners, helping students
              explore robotics, programming, and real-world innovation.
            </p>
          </div>
          <figure className="about-intro__visual">
            <img
              src="/images/aboutus_pic.jpeg"
              alt="TechTics at SPEC 19 - NED University"
              loading="lazy"
            />
            <figcaption>
              <span className="about-intro__visual-mark" aria-hidden="true">
                ✳
              </span>
              TechTics at SPEC 19 - NED University
            </figcaption>
          </figure>
        </section>

        <section className="about-card" aria-labelledby="vision-title">
          <div className="about-section-heading">
            <p className="about-kicker">Where we are heading</p>
            <h2 id="vision-title">Our Vision</h2>
            <p>
              To introduce a centralized robotics curriculum for students from
              Grade 3 to Grade 12 in Pakistan, while providing them with
              research and development opportunities. This dual approach enables
              students to transform their innovative ideas into reality and
              contribute meaningfully to the field of robotics.
            </p>
          </div>
        </section>

        <section className="about-card about-team" aria-labelledby="team-title">
          <div className="about-section-heading">
            <p className="about-kicker">The people behind the mission</p>
            <h2 id="team-title">TechTics Team</h2>
          </div>
          <div className="about-team__grid">
            {team.map((member) => (
              <article className="about-team-card" key={member.name}>
                <img
                  className="about-team-card__avatar"
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />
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

        <section className="about-card about-stats" aria-label="TechTics Club in numbers">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="about-card" aria-labelledby="robofest-title">
          <div className="about-section-heading">
            <h2 id="robofest-title">RoboFest – A Signature Event of TechTics</h2>
            <p>
              <strong>Since 2026</strong>, RoboFest has proudly stood as the
              flagship event of TechTics — a dynamic competition and immersive
              learning experience designed to empower young innovators.
            </p>
            <p>
              RoboFest provides students with the opportunity to compete,
              collaborate, and showcase their talents across four exciting
              categories:
            </p>
          </div>
          <ul className="about-categories">
            {categories.map(([title, text]) => (
              <li key={title}>
                <strong>{title}:</strong> {text}
              </li>
            ))}
          </ul>
          <p className="about-categories__note">
            RoboFest is more than just a competition — it is a celebration of
            creativity, technology, and the limitless potential of future
            leaders.
          </p>
          <img
            className="about-event-photo"
            src="/images/trophy.JPG"
            alt="RoboFest Event"
            loading="lazy"
          />
        </section>

        <section className="about-card" aria-labelledby="partners-title">
          <div className="about-section-heading">
            <h2 id="partners-title">Our Partners</h2>
          </div>
          <div className="about-partners">
            {partners.map(([name, logo]) => (
              <img key={name} src={logo} alt={name} loading="lazy" />
            ))}
          </div>
        </section>

        <section className="about-card" aria-labelledby="join-title">
          <div className="about-section-heading">
            <h2 id="join-title">Join Our Community Today!</h2>
            <p>
              Become part of a thriving community of tech enthusiasts. Whether
              you&apos;re a beginner or an expert, there&apos;s a place for you in
              TechTics Club.
            </p>
            <p>
              <Link className="about-button" to="/contact-us">
                Join Now <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default AboutUs

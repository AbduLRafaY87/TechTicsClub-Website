import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './HomePage.css'

const heroSlides = [
  {
    eyebrow: 'Technology for everyone',
    title: 'Curiosity today. Innovation tomorrow.',
    description:
      'A place for students to learn new skills, build bold ideas, and discover what technology can make possible.',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=85',
    imageAlt: '',
  },
  {
    eyebrow: 'AI · Robotics · Research',
    title: 'Ideas deserve the chance to become real.',
    description:
      'From the first question to a working prototype, we help young innovators turn imagination into meaningful work.',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=2000&q=85',
    imageAlt: '',
  },
  {
    eyebrow: 'A community of makers',
    title: 'Learn together. Build what matters.',
    description:
      'Meet mentors, take on real challenges, and grow alongside a community that believes in the next generation.',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=85',
    imageAlt: '',
  },
]

const featuredPrograms = [
  {
    year: '2026 · Research',
    title: 'AIRSC',
    subtitle: 'Artificial Intelligence & Robotics Student Conference',
    description:
      'A five-month research journey where student teams design, build, document, and present original AI and robotics projects.',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1800&q=85',
    alt: 'A close-up of a robotics project',
    path: '/r-and-d',
    action: 'Explore AIRSC',
  },
  {
    year: 'Competition · 2026',
    title: 'ProBattleXTechTics 2026',
    subtitle: 'Fight to Win',
    description: '',
    image: '/images/featured_programs/ibaprobattle.png',
    alt: 'IBAProbattleXTechTics',
    path: '/contact-us',
    action: 'Ask about it',
  },
  {
    year: 'Collaboration',
    title: 'RoboVista',
    subtitle: 'A Joint collaboration between TAFS and TechTics Club',
    description: '',
    image: '/images/featured_programs/RoboVistaXTechtics.png',
    alt: 'RoboVista by TAFS and TechTics Club',
    path: '/about-us',
    action: 'About TechTics Club',
  },
  {
    year: 'Boot camp · 2026',
    title: 'Python Virtual Boot Camp Lumbumbashi 2026',
    subtitle: 'Hosted by AKEB',
    description: 'Beginning the year 2026 with Python Virtual bootcamp for Lumbumbashi Students hosted by AKEB',
    image: '/images/featured_programs/pythonBatch2.jpeg',
    alt: 'Python Virtual Boot Camp Lumbumbashi',
    path: '/courses',
    action: 'View courses',
  },
  {
    year: 'Boot camp · 2025',
    title: 'Python Virtual Boot Camp Kinshasa',
    subtitle: 'Hosted by AKEB',
    description: 'Ended the year 2025 with Python Virtual bootcamp for Kinshasa Students hosted by AKEB',
    image: '/images/featured_programs/kinshasa_batch1.png',
    alt: 'Python Virtual Boot Camp Kinshasa',
    path: '/courses',
    action: 'View courses',
  },
  {
    year: 'Student robotics · 2026',
    title: 'RoboFest 2026',
    subtitle: 'Swarm Robotics: Bridging Gaps, Empowering Equality',
    description: '',
    image: '/images/featured_programs/robofest2026.jpg',
    alt: 'RoboFest 2026 organisers and volunteers on stage',
    path: '/robofest',
    action: 'Discover RoboFest',
  },
]

const offers = [
  {
    icon: '</>',
    title: 'Technical Workshops',
    description:
      'Hands-on workshops on the latest technologies, programming languages, and tools.',
    tone: 'blue',
  },
  {
    icon: '✳',
    title: 'Competitions',
    description:
      'Participate in hackathons, coding challenges, and robotics competitions.',
    tone: 'cyan',
  },
  {
    icon: '◎',
    title: 'Community',
    description:
      'Join a vibrant community of tech enthusiasts, mentors, and industry professionals.',
    tone: 'violet',
  },
]

const events = [
  {
    date: 'TBD · September 2026',
    type: 'Robotics',
    title: 'RoboFest 2026',
    description: 'RoboFest 2026 brings first time in Pakistan. Swarm Robotics - Bridging Gaps, Empowering Equality',
    image: '/images/upcoming_events/Robofest_26_sept.png',
    alt: 'RoboFest 2026 poster',
    url: 'https://robofest.pk',
  },
  {
    date: 'TBD · Whole Year',
    type: 'Internship',
    title: 'Internship',
    description: 'Get an internship opportunity and support TechTics Club',
    image: '/images/upcoming_events/internships.png',
    alt: 'TechTics Club internship',
  },
  {
    date: '27 - 28 September 2025',
    type: 'Robotics',
    title: 'Robofest 2025',
    description: 'RoboFest 2025 finally came to an end, gathering 1500+ participants at BCP Pechs Campus.',
    image: '/images/upcoming_events/Robofest2025_end.png',
    alt: 'RoboFest 2025',
    url: 'https://robofest.pk',
  },
  {
    date: 'Date to be announced',
    type: 'Research conference',
    title: 'AIRSC 2026',
    description:
      'A national showcase for student AI and robotics projects, research papers, and fresh ideas.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    alt: 'Students collaborating around a laptop',
  },
]

const testimonials = [
  {
    quote: 'The Robotics Club stands head and shoulders above the rest. Their commitment to excellence, outstanding instructors, top-notch resources, and sense of community make this club an absolute gem. I am immensely grateful for the opportunities it has provided me, and I wholeheartedly recommend it to anyone passionate about robotics and programming. Joining this club has been a game-changer for me, and I am excited to see how it continues to shape the future of aspiring technologists and innovators',
    name: 'Amna Mustafa',
    role: 'Student Ambassador RoboFest 2023',
    image: '/images/amna.jpg',
    alt: 'Amna Mustafa',
  },
  {
    quote: 'TechTics Club organized first time ROBOFest (Robots Competition and Coding) in karachi. And I\'m lucky to participate as a volunteer on this big event in karachi. I wish this event held again and again for our childrens. Thank you Kamran and Asil for organized this special event for our cute childrens.',
    name: 'Mudassir Ali Syed',
    role: 'RoboFest 2026 Volunteer',
    image: '/images/mudassir.jpg',
    alt: 'Mudassir Ali Syed',
  },
  {
    quote: 'ROBOFEST\'22 showcased an impressive array of talent and innovation from participating teams. The event brought together aspiring students and robotics enthusiasts who demonstrated their technical prowess through various challenges and tasks.',
    name: 'Navira Nasir',
    role: 'RoboFest 2026 Volunteer',
    image: '/images/navira.jpg',
    alt: 'Navira Nasir',
  },
  {
    quote: 'The atmosphere was charged with excitement and creativity as we joined numerous talented students from different schools to showcase our robotic prowess. While I was eager to encourage my team to clinch the top spot, fate had other plans. Although we landed in the third position, I couldn\'t have been prouder of our collective effort and determination. Together, we poured our hearts and minds into the competition, pushing our robots to their limits and showcasing the culmination of months of hard work and ingenuity. Celebrating the achievements of fellow competitors, witnessing incredible robots in action, and learning from other participants were some of the highlights that made the event truly exceptional.',
    name: 'Saif Ayaz',
    role: 'RoboFest 2026 Ambassador',
    image: '/images/saif.png',
    alt: 'Saif Ayaz',
  },
]

function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const programTrackRef = useRef(null)

  const activeHero = heroSlides[heroIndex]

  function moveHero(direction) {
    setHeroIndex(
      (current) => (current + direction + heroSlides.length) % heroSlides.length,
    )
  }

  function moveProgram(direction) {
    const track = programTrackRef.current
    const firstSlide = track?.querySelector('.home-program-slide')

    if (!track || !firstSlide) return

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    track.scrollBy({
      left: direction * (firstSlide.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    })
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault()

    const subject = encodeURIComponent('TechTics Club newsletter subscription')
    const body = encodeURIComponent(
      `Please add ${newsletterEmail} to the TechTics Club newsletter.`,
    )

    window.location.href = `mailto:info@techticsclub.com?subject=${subject}&body=${body}`
    setNewsletterMessage(
      'Your email app will open with a subscription request. Send the message to complete signup.',
    )
  }

  return (
    <main className="home-page">
      <section
        className="home-hero"
        aria-label="TechTics Club introduction"
        aria-roledescription="carousel"
      >
        {heroSlides.map((slide, index) => (
          <div
            aria-hidden="true"
            className={`home-hero__image${index === heroIndex ? ' is-active' : ''}`}
            key={slide.title}
          >
            <img src={slide.image} alt={slide.imageAlt} />
          </div>
        ))}
        <div className="home-hero__scrim" />

        <div className="home-container home-hero__inner">
          <div className="home-hero__copy" aria-live="polite" aria-atomic="true">
            <p className="home-eyebrow">
              <span className="home-eyebrow__dot" />
              {activeHero.eyebrow}
            </p>
            <h1>{activeHero.title}</h1>
            <p className="home-hero__description">
              {activeHero.description}
            </p>
            <div className="home-hero__actions">
              <a className="home-button home-button--primary" href="#featured">
                Explore our programs <span aria-hidden="true">↗</span>
              </a>
              <Link className="home-button home-button--quiet" to="/about-us">
                About TechTics Club
              </Link>
            </div>
          </div>

          <div className="home-hero__bottom">
            <span className="home-hero__counter">
              <strong>0{heroIndex + 1}</strong>
              <span className="home-hero__counter-divider" />
              0{heroSlides.length}
            </span>
            <div
              aria-label="Hero slider controls"
              className="home-slider-controls"
              role="group"
            >
              <button
                aria-label="Previous slide"
                className="home-slider-arrow"
                onClick={() => moveHero(-1)}
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <div className="home-slider-dots">
                {heroSlides.map((slide, index) => (
                  <button
                    aria-current={index === heroIndex ? 'true' : undefined}
                    aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                    className={`home-slider-dot${index === heroIndex ? ' is-active' : ''}`}
                    key={slide.title}
                    onClick={() => setHeroIndex(index)}
                    type="button"
                  />
                ))}
              </div>
              <button
                aria-label="Next slide"
                className="home-slider-arrow"
                onClick={() => moveHero(1)}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <span className="home-hero__signature">
              Learn <i>·</i> Build <i>·</i> Belong
            </span>
          </div>
        </div>
      </section>

      <section
        className="home-section home-featured"
        id="featured"
        aria-labelledby="home-featured-title"
      >
        <div className="home-container">
          <div className="home-section-heading home-section-heading--row">
            <div>
              <p className="home-kicker">Make something meaningful</p>
              <h2 id="home-featured-title">
                Featured <span>Programs</span>
              </h2>
            </div>
            <div
              className="home-featured__controls"
              role="group"
              aria-label="Featured program controls"
            >
              <button
                aria-label="Previous featured program"
                className="home-slider-arrow home-slider-arrow--light"
                onClick={() => moveProgram(-1)}
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                aria-label="Next featured program"
                className="home-slider-arrow home-slider-arrow--light"
                onClick={() => moveProgram(1)}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div
            aria-label="Featured programs"
            aria-roledescription="carousel"
            className="home-program-carousel"
            role="region"
          >
            <div
              className="home-program-carousel__track"
              ref={programTrackRef}
            >
              {featuredPrograms.map((program, index) => (
                <article
                  aria-label={`${program.title}, slide ${index + 1} of ${featuredPrograms.length}`}
                  aria-roledescription="slide"
                  className="home-program-slide"
                  key={program.title}
                >
                  <img
                    alt={program.alt}
                    className="home-program-slide__image"
                    loading="lazy"
                    src={program.image}
                  />
                  <div className="home-program-slide__shade" />
                  <p className="home-program-slide__hint">
                    <span aria-hidden="true">✦</span> Hover to explore
                  </p>
                  <div className="home-program-slide__content">
                    <p className="home-program-slide__year">{program.year}</p>
                    <h3>{program.title}</h3>
                    <p className="home-program-slide__subtitle">
                      {program.subtitle}
                    </p>
                    {program.description && (
                      <p className="home-program-slide__description">
                        {program.description}
                      </p>
                    )}
                    <Link to={program.path}>
                      {program.action} <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="home-program-carousel__footer">
            <p>Scroll or swipe to explore our programs</p>
            <Link to="/courses">
              Explore all programs <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="home-section home-offers"
        id="offerings"
        aria-labelledby="home-offers-title"
      >
        <div className="home-container">
          <div className="home-section-heading">
            <p className="home-kicker">What we offer</p>
            <h2 id="home-offers-title">
              Learn, compete, <span>and connect.</span>
            </h2>
            <p>
              We bring together the skills, experiences, and people that help
              young innovators find their next big idea.
            </p>
          </div>
          <div className="home-offers__grid">
            {offers.map((offer, index) => (
              <article
                className={`home-offer-card home-offer-card--${offer.tone}`}
                key={offer.title}
              >
                <div className="home-offer-card__top">
                  <span className="home-offer-card__icon" aria-hidden="true">
                    {offer.icon}
                  </span>
                  <span className="home-offer-card__number">
                    0{index + 1}
                  </span>
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <span className="home-offer-card__line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-section home-events"
        id="upcoming-events"
        aria-labelledby="home-events-title"
      >
        <div className="home-container">
          <div className="home-section-heading home-section-heading--row">
            <div>
              <p className="home-kicker">Save your curiosity a seat</p>
              <h2 id="home-events-title">
                Upcoming <span>Events</span>
              </h2>
            </div>
          </div>
          <div className="home-events__grid">
            {events.map((event) => (
              <article className="home-event-card" key={event.title}>
                <div className="home-event-card__image-wrap">
                  <img
                    alt={event.alt}
                    className="home-event-card__image"
                    loading="lazy"
                    src={event.image}
                  />
                  <span className="home-event-card__type">{event.type}</span>
                </div>
                <div className="home-event-card__content">
                  <p className="home-event-card__date">
                    <span aria-hidden="true">◷</span> {event.date}
                  </p>
                  <h3>{event.title}</h3>
                  <p className="home-event-card__description">
                    {event.description}
                  </p>
                  {event.url ? (
                    <a
                      className="home-event-card__register"
                      href={event.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Register Now <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link className="home-event-card__register" to="/contact-us">
                      Register Now <span aria-hidden="true">↗</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-section home-testimonials"
        aria-labelledby="home-testimonials-title"
      >
        <div className="home-container">
          <div className="home-section-heading home-section-heading--center">
            <p className="home-kicker">Stories from our community</p>
            <h2 id="home-testimonials-title">
              What Our <span>Members Say</span>
            </h2>
          </div>
          <div className="home-testimonials__grid">
            {testimonials.map((testimonial) => (
              <article
                className="home-testimonial-card"
                key={testimonial.name}
              >
                <span
                  className="home-testimonial-card__quote-mark"
                  aria-hidden="true"
                >
                  “
                </span>
                <blockquote>{testimonial.quote}</blockquote>
                <div className="home-testimonial-card__author">
                  <img
                    alt={testimonial.alt}
                    loading="lazy"
                    src={testimonial.image}
                  />
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-section home-partners"
        aria-labelledby="home-partners-title"
      >
        <div className="home-container">
          <div className="home-section-heading home-section-heading--center">
            <p className="home-kicker">Better, together</p>
            <h2 id="home-partners-title">
              Our <span>Partners</span>
            </h2>
            <p>
              We work alongside the people who make hands-on learning possible.
            </p>
          </div>
          <div className="home-partners__grid">
            <img
              alt="DHA Suffa"
              loading="lazy"
              src="/images/logo/DHA_Suffu.png"
            />
            <img
              alt="Plato's Planet"
              loading="lazy"
              src="/images/logo/platos_planet.png"
            />
            <img
              alt="Robot Academy"
              loading="lazy"
              src="/images/logo/robot_academy.png"
            />
          </div>
        </div>
      </section>

      <section
        className="home-newsletter"
        id="newsletter"
        aria-labelledby="home-newsletter-title"
      >
        <div className="home-container home-newsletter__inner">
          <div className="home-newsletter__copy">
            <p className="home-kicker">A little inspiration in your inbox</p>
            <h2 id="home-newsletter-title">
              Subscribe to Our <span>Newsletter</span>
            </h2>
            <p>
              Stay updated with the latest events, workshops, and opportunities
              at TechticsClub.
            </p>
          </div>
          <form
            className="home-newsletter__form"
            onSubmit={handleNewsletterSubmit}
          >
            <label className="home-sr-only" htmlFor="newsletter-email">
              Your email address
            </label>
            <div className="home-newsletter__input-row">
              <input
                autoComplete="email"
                id="newsletter-email"
                name="email"
                onChange={(event) => setNewsletterEmail(event.target.value)}
                placeholder="Enter your email address"
                required
                type="email"
                value={newsletterEmail}
              />
              <button type="submit">
                Subscribe <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p aria-live="polite" className="home-newsletter__disclaimer">
              {newsletterMessage ||
                'Submitting opens your email app so you can send your subscription request.'}
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}

export default HomePage

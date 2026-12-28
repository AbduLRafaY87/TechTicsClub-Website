import { Link } from "react-router-dom";
import "./LiveResearch.css";

const INSTRUCTORS = [
  {
    name: "Kamran",
    role: "CEO, TechTics Club",
    image: "/images/kamran.jpg",
    bio: "Kamran, the CEO of TechTics Club, is a highly skilled instructor proficient in multiple programming languages. His exceptional knowledge and expertise are truly impressive."
  },
  {
    name: "Asil",
    role: "Co-Founder, TechTics Club",
    image: "/images/asil.jpg",
    bio: "Meet Asil, a robotics enthusiast and expert instructor specializing in Arduino. With hands-on experience and passion for innovation, Asil guides students and professionals in exploring the world of robotics and automation. His expertise empowers learners to build and create cutting-edge projects."
  }
];
const AREAS = [
  {
    "title": "Environment and Sustainability",
    "intro": "Developing solutions to environmental challenges using robotics and AI:",
    "points": [
      "Waste management systems",
      "Pollution monitoring and mitigation",
      "Sustainable resource utilization",
      "Climate change modeling and prediction"
    ]
  },
  {
    "title": "Robotics",
    "intro": "Exploring advancements in robotics, including:",
    "points": [
      "Design and development of novel robotic systems",
      "Deployment of robots in various sectors",
      "Robot perception, manipulation, and navigation"
    ]
  },
  {
    "title": "Robotics for Education",
    "intro": "Creating educational tools and platforms that leverage robotics to:",
    "points": [
      "Enhance learning experiences and outcomes",
      "Develop problem-solving and critical thinking skills",
      "Foster interest in STEM fields"
    ]
  },
  {
    "title": "Robotic AI and Machine Learning",
    "intro": "Investigating AI and machine learning applications in robotics, enabling robots to:",
    "points": [
      "Learn from experience and adapt to new situations",
      "Interact with their environment and humans",
      "Make decisions autonomously"
    ]
  },
  {
    "title": "Human-Robot Interaction",
    "intro": "Designing intuitive and effective interfaces for humans to interact with robots, enhancing:",
    "points": [
      "Collaboration and teamwork",
      "Usability and user experience",
      "Trust and acceptance of robots"
    ]
  },
  {
    "title": "Swarm Robotics",
    "intro": "Studying the behavior and applications of multiple robots working together to:",
    "points": [
      "Achieve complex tasks and goals",
      "Demonstrate emergent behavior",
      "Enhance robustness and scalability"
    ]
  },
  {
    "title": "Autonomous Vehicles and Drones",
    "intro": "Developing autonomous systems for:",
    "points": [
      "Transportation and logistics",
      "Surveillance and monitoring",
      "Inspection and maintenance",
      "Utilizing AI, sensor integration, and control systems"
    ]
  }
];
const STATS = [
  {
    "value": "50+",
    "label": "Active Projects"
  },
  {
    "value": "120+",
    "label": "Publications"
  },
  {
    "value": "25+",
    "label": "Patents"
  },
  {
    "value": "40+",
    "label": "Industry Partners"
  }
];
const TIMELINE = [
  {
    "year": "2023",
    "title": "3-in-1 IoT-based Car",
    "text": "This innovative system integrates automated car wash, interior detailing, and protective coating into one solution. Using IoT sensors and microcontrollers like Arduino or Raspberry Pi, it detects car size and shape to optimize water and detergent usage. Users can schedule sessions remotely via a mobile app, enjoying convenience, efficiency, and customization while reducing waste and environmental impact."
  },
  {
    "year": "2026",
    "title": "SMART DUSTBIN",
    "text": "Our smart dustbin concept revolutionizes waste management with an intelligent system that autonomously collects trash and responds to user requests via a mobile app. Equipped with sensors, it automatically opens the lid for hands-free disposal and monitors fill levels, sending real-time updates to users' phones. Leveraging IoT integration and Bluetooth connectivity, this system enhances hygiene, increases efficiency, and provides a convenient user experience."
  },
  {
    "year": "2021",
    "title": "Smart Home Energy Management",
    "text": "Completed the development and testing of an IoT-based energy management system for residential use."
  },
  {
    "year": "2020",
    "title": "AR/VR Educational Platform",
    "text": "Developed an augmented and virtual reality platform for immersive educational experiences."
  },
  {
    "year": "2019",
    "title": "Renewable Energy Systems",
    "text": "Launched research into efficient solar energy harvesting and storage technologies."
  }
];
const PUBLICATIONS = [
  {
    "title": "Deep Learning Approaches for Agricultural Drone Image Analysis: A Comprehensive Study",
    "authors": "Wilson, J., Chen, S., Rodriguez, M.",
    "venue": "Journal of Computer Vision in Agriculture, 2023",
    "summary": "This paper presents a comprehensive analysis of various deep learning architectures for processing and analyzing agricultural drone imagery for crop health assessment and yield prediction."
  },
  {
    "title": "Smart Home Energy Optimization: An IoT-Based Approach",
    "authors": "Taylor, E., Wilson, J., Smith, R.",
    "venue": "IEEE Internet of Things Journal, 2026",
    "summary": "This research presents a novel IoT architecture for optimizing energy consumption in residential buildings through real-time monitoring and automated control systems."
  },
  {
    "title": "Advancements in Medical Image Classification Using Transformer Neural Networks",
    "authors": "Rodriguez, M., Chen, S., Johnson, A.",
    "venue": "Medical Artificial Intelligence, 2023",
    "summary": "This paper introduces a novel transformer-based neural network architecture for medical image classification that achieves state-of-the-art accuracy on several benchmark datasets."
  },
  {
    "title": "AR/VR Technologies in Education: Impact on Learning Outcomes and Knowledge Retention",
    "authors": "Taylor, E., Wilson, J., Garcia, M.",
    "venue": "Journal of Educational Technology, 2026",
    "summary": "This study evaluates the effectiveness of augmented and virtual reality technologies in educational settings and their impact on student learning outcomes and knowledge retention."
  }
];

function LiveResearch() {
  return (
    <div className="lr">
      <section className="airsc-container lr-block">
        <h2>Research &amp; Development</h2>
        <p>
          Exploring the frontiers of technology through innovative research and development projects
          that address real-world challenges.
        </p>
      </section>

      <section className="airsc-container lr-block">
        <h2>Meet Our Expert Instructors</h2>
        <div className="lr-grid">
          {INSTRUCTORS.map((p) => (
            <article className="lr-card" key={p.name}>
              <img src={p.image} alt={p.name} loading="lazy" />
              <h3>{p.name}</h3>
              <small>{p.role}</small>
              <p>{p.bio}</p>
            </article>
          ))}
        </div>
      </section>


      <section className="airsc-container lr-block">
        <h2>Research Areas</h2>
        <div className="lr-grid">
          {AREAS.map((a) => (
            <article className="lr-card" key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.intro}</p>
              <ul>{a.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="airsc-container lr-block">
        <h2>R&amp;D Impact</h2>
        <dl className="lr-stats">
          {STATS.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="airsc-container lr-block">
        <h2>Research Timeline</h2>
        <ol className="lr-timeline">
          {TIMELINE.map((t) => (
            <li key={t.title}><strong>{t.year} — {t.title}</strong><p>{t.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="airsc-container lr-block">
        <h2>Recent Publications</h2>
        <div className="lr-grid">
          {PUBLICATIONS.map((p) => (
            <article className="lr-card" key={p.title}>
              <h3>{p.title}</h3>
              <small>{p.authors} · {p.venue}</small>
              <p>{p.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="airsc-container lr-block">
        <h2>Collaborate With Us</h2>
        <p>
          Join our research initiatives and collaborate on cutting-edge technology projects that are
          shaping the future.
        </p>
        <Link to="/contact-us">Get In Touch</Link>
      </section>
    </div>
  );
}

export default LiveResearch;

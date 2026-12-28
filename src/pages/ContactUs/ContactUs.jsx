import { useState } from "react";
import "./ContactUs.css";

/* ------------------------------------------------------------------ */
/*  EDIT HERE                                                          */
/* ------------------------------------------------------------------ */

const ADDRESS = "106 Adam Umar St, Garden East Soldier Bazaar, Karachi, 75550, Pakistan";
const MAPS_QUERY = encodeURIComponent(`TechTics Club, ${ADDRESS}`);
const MAPS_URL = "https://maps.app.goo.gl/oDXndDz5hDDsFkHQA";

// Leave empty to open the visitor's email app (mailto) on submit.
// Or paste a Formspree / Web3Forms / your own API URL to POST the form as JSON.
const FORM_ENDPOINT = "";
const FORM_TO_EMAIL = "info@techticsclub.com";

const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/share/1FwMtvXVXR/", path: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.500A.500.500 0 0 1 14 8Z" },
  { name: "Instagram", href: "https://www.instagram.com/techticsclub?igsh=MTEwN2N5NTA1azFnYw==", path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.500-1.500h.01" },
  { name: "LinkedIn", href: "https://pk.linkedin.com/company/techticsclub", path: "M4 9h4v12H4V9Zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm5 6h4v2c.700-1.200 2-2.200 4-2.200 3.500 0 4 2.300 4 5.200V21h-4v-6.200c0-1.400-.100-2.800-1.900-2.800S15 13.300 15 14.800V21h-4V9Z" },
  { name: "YouTube", href: "https://www.youtube.com/@techticsclub8516", path: "M22 8.500a3 3 0 0 0-2-2C18 6 12 6 12 6s-6 0-8 .500a3 3 0 0 0-2 2C1.500 10 1.500 12 1.500 12s0 2 .500 3.500a3 3 0 0 0 2 2C6 18 12 18 12 18s6 0 8-.500a3 3 0 0 0 2-2c.500-1.500.500-3.500.500-3.500s0-2-.500-3.500ZM10 15V9l5 3-5 3Z" },
  { name: "GitHub", href: "https://github.com/TechTicsClub", path: "M12 2a10 10 0 0 0-3.200 19.500c.500.100.700-.200.700-.500v-1.800c-2.800.600-3.400-1.200-3.400-1.200-.500-1.200-1.100-1.500-1.100-1.500-.900-.600.100-.600.100-.600 1 .100 1.500 1 1.500 1 .900 1.500 2.300 1.100 2.900.800.100-.700.400-1.100.600-1.300-2.200-.300-4.600-1.100-4.600-5 0-1.100.400-2 1-2.700-.100-.300-.400-1.300.100-2.700 0 0 .800-.300 2.700 1a9.400 9.400 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .500 1.400.200 2.400.100 2.700.600.700 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .400.300.700.900.700 1.800V21c0 .300.200.600.700.500A10 10 0 0 0 12 2Z" },
];

const FAQS = [
  {
    q: "How can I join TechTics Club?",
    a: "To join TechTics Club, you can fill out the membership application form on our website or visit our office during working hours. We welcome students from all educational backgrounds who are passionate about technology and innovation. Membership is open throughout the year, with special recruitment drives at the beginning of each semester.",
  },
  {
    q: "What are the membership benefits?",
    a: "Members of TechTics Club enjoy numerous benefits, including access to exclusive workshops and training sessions, opportunities to participate in national and international competitions, networking with industry professionals, access to our tech resources and equipment, mentorship from senior members, and the chance to work on innovative projects that can enhance your portfolio.",
  },
  {
    q: "How can my organization partner with TechTics Club?",
    a: "We welcome partnerships with educational institutions, tech companies, and other organizations that share our vision of promoting technology and innovation. You can partner with us as event sponsors, workshop facilitators, competition judges, or mentors for our projects. Please contact our partnerships team at partners@techticsclub.com to discuss potential collaboration opportunities.",
  },
  {
    q: "When and where are your regular meetings held?",
    a: "Our general body meetings are held every Friday from 4:00 PM to 6:00 PM at the ICCBS Technology Incubator. Special interest groups and project teams may have additional meeting schedules throughout the week. Meeting announcements are sent via email and posted on our social media channels.",
  },
  {
    q: "Do I need prior technical knowledge to join?",
    a: "No, you don't need prior technical knowledge to join TechTics Club. We welcome members with all levels of experience, from beginners to advanced. Our club provides learning opportunities and mentorship to help you develop your skills. The most important requirements are enthusiasm, willingness to learn, and a passion for technology.",
  },
];

const INFO_CARDS = [
  {
    key: "visit",
    title: "Visit Us",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z" />
        <circle cx="12" cy="9.500" r="2.500" />
      </svg>
    ),
    body: <p>{ADDRESS}</p>,
    link: { label: "View on map", href: MAPS_URL },
  },
  {
    key: "email",
    title: "Email Us",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7.500 8 6 8-6" />
      </svg>
    ),
    body: (
      <ul>
        <li><span>General Inquiries</span><a href="mailto:info@techticsclub.com">info@techticsclub.com</a></li>
        <li><span>RoboFest</span><a href="mailto:robofest@techticsclub.com">robofest@techticsclub.com</a></li>
        <li><span>Careers</span><a href="mailto:hr@techticsclub.com">hr@techticsclub.com</a></li>
      </ul>
    ),
  },
  {
    key: "call",
    title: "Call Us",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
      </svg>
    ),
    body: (
      <ul>
        <li><span>Main office</span><a href="tel:+923258988646">+92 325 8988646</a></li>
        <li><span>Support</span><a href="tel:+923258988647">+92 325 8988647</a></li>
        <li><span>Working Hours</span><em>Monday-Friday, 9am-5pm</em></li>
      </ul>
    ),
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ------------------------------------------------------------------ */
/*  Pieces                                                             */
/* ------------------------------------------------------------------ */

function Field({ label, error, children }) {
  return (
    <label className={`ct-field ${error ? "has-error" : ""}`}>
      <span className="ct-field__label">{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

function ContactForm() {
  const empty = { name: "", email: "", subject: "", message: "", agree: false };
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const set = (k) => (e) =>
    setData((d) => ({ ...d, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const validate = () => {
    const er = {};
    if (!data.name.trim()) er.name = "Please enter your name";
    if (!EMAIL_RE.test(data.email)) er.email = "Enter a valid email address";
    if (!data.subject.trim()) er.subject = "Please add a subject";
    if (data.message.trim().length < 10) er.message = "Tell us a little more (10+ characters)";
    if (!data.agree) er.agree = "You need to agree to continue";
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
        window.location.href = `mailto:${FORM_TO_EMAIL}?subject=${encodeURIComponent(
          data.subject
        )}&body=${encodeURIComponent(body)}`;
      }
      setStatus("sent");
      setData(empty);
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="ct-success" role="status">
        <div className="ct-success__tick">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.500 4.500 4.500L19 7.500" />
          </svg>
        </div>
        <h3>{FORM_ENDPOINT ? "Message sent" : "Message ready to go"}</h3>
        <p>
          {FORM_ENDPOINT
            ? "Your message has been sent successfully! We'll get back to you soon."
            : "Thanks for reaching out. We will get back to you as soon as we can."}
        </p>
        <button type="button" className="ct-btn ct-btn--outline" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={onSubmit} noValidate>
      <div className="ct-form__row">
        <Field label="Your name *" error={errors.name}>
          <input type="text" value={data.name} onChange={set("name")} placeholder="Ali Khan" autoComplete="name" />
        </Field>
        <Field label="Email address *" error={errors.email}>
          <input type="email" value={data.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
        </Field>
      </div>
      <Field label="Subject *" error={errors.subject}>
        <input type="text" value={data.subject} onChange={set("subject")} placeholder="How can we help?" />
      </Field>
      <Field label="Your message *" error={errors.message}>
        <textarea rows={6} value={data.message} onChange={set("message")} placeholder="Write your message here..." />
      </Field>

      <label className={`ct-check ${errors.agree ? "has-error" : ""}`}>
        <input type="checkbox" checked={data.agree} onChange={set("agree")} />
        <span>
          I agree to the <a href="/privacy">privacy policy</a> and <a href="/terms">terms of service</a> *
        </span>
      </label>
      {errors.agree && <small className="ct-err" role="alert">{errors.agree}</small>}

      {status === "failed" && (
        <p className="ct-err ct-err--box" role="alert">
          Something went wrong. Please try again or email us directly.
        </p>
      )}

      <button className="ct-btn ct-btn--primary ct-form__submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21 3-9.500 9.500M21 3l-6.500 18-3-8.500L3 9.500 21 3Z" />
        </svg>
      </button>
    </form>
  );
}

function FaqItem({ item, open, onToggle, id }) {
  return (
    <div className={`ct-faq ${open ? "is-open" : ""}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span>{item.q}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div className="ct-faq__panel" id={id} role="region">
        <div>
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) return setState("invalid");
    // TODO: send `email` to your newsletter service here
    setState("done");
    setEmail("");
  };

  return (
    <div className="ct-news">
      <div className="ct-news__glow" />
      <h2>Subscribe to our newsletter</h2>
      <p>Get the latest updates on events, workshops, and tech trends delivered straight to your inbox.</p>
      {state === "done" ? (
        <p className="ct-news__ok" role="status">You are in. Thanks for subscribing!</p>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setState("idle");
            }}
            placeholder="Your email address"
            aria-label="Email address"
            aria-invalid={state === "invalid"}
          />
          <button type="submit">Subscribe</button>
        </form>
      )}
      {state === "invalid" && <small role="alert">Please enter a valid email address.</small>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ContactUs() {
  const [openFaq, setOpenFaq] = useState(1);

  return (
    <main className="ct-page">
      {/* HERO */}
      <section className="ct-hero">
        <div className="ct-hero__bg" />
        <div className="ct-container ct-hero__inner">
          <span className="ct-pill"><i /> We reply within 1 to 2 working days</span>
          <h1>
            Get in <span className="ct-grad">touch</span>
          </h1>
          <p>
            Have questions or want to join TechTics Club? We'd love to hear from you. Reach out to us
            through any of the channels below.
          </p>
        </div>
      </section>

      {/* INFO CARDS (overlap the hero) */}
      <section className="ct-container ct-info">
        {INFO_CARDS.map((c) => (
          <article key={c.key} className={`ct-info__card ct-info__card--${c.key}`}>
            <div className="ct-info__icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <div className="ct-info__body">{c.body}</div>
            {c.link && (
              <a className="ct-link" href={c.link.href} target="_blank" rel="noreferrer">
                {c.link.label} <span aria-hidden="true">&rarr;</span>
              </a>
            )}
          </article>
        ))}
      </section>

      {/* FORM + MAP */}
      <section className="ct-section">
        <div className="ct-container ct-split">
          <div className="ct-formwrap">
            <span className="ct-eyebrow">Write to us</span>
            <h2 className="ct-title">Send us a message</h2>
            <p className="ct-sub">Fill in the form and our team will get back to you shortly.</p>
            <ContactForm />
          </div>

          <aside className="ct-mapwrap">
            <span className="ct-eyebrow">Find us</span>
            <h2 className="ct-title">Visit the incubation centre</h2>
            <div className="ct-map">
              <iframe
                title="TechTics Club location"
                src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="ct-map__addr">{ADDRESS}</p>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="ct-section ct-section--tint">
        <div className="ct-container ct-narrow">
          <div className="ct-center">
            <span className="ct-eyebrow">Answers</span>
            <h2 className="ct-title">Frequently asked questions</h2>
          </div>
          <div className="ct-faqs">
            {FAQS.map((f, i) => (
              <FaqItem
                key={f.q}
                id={`ct-faq-${i}`}
                item={f}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="ct-section ct-social">
        <div className="ct-container ct-center">
          <h2 className="ct-title">Connect with us</h2>
          <p className="ct-sub">Follow us on social media to stay updated with our latest events, workshops, and tech news.</p>
          <div className="ct-social__row">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                <svg viewBox="0 0 24 24" fill={s.name === "Instagram" ? "none" : "currentColor"} stroke={s.name === "Instagram" ? "currentColor" : "none"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="ct-section ct-section--last">
        <div className="ct-container">
          <Newsletter />
        </div>
      </section>
    </main>
  );
}
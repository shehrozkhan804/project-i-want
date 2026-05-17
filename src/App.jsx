import React, { useMemo, useEffect, useState } from "react";
import "./App.css";

export default function App() {

  // ================= FAQ =================
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What types of SaaS projects do you work on?",
      answer:
        "I primarily work on SaaS landing pages, startup websites, dashboards, and scalable frontend systems built with React.",
    },
    {
      question: "Do you only design or also develop the frontend?",
      answer:
        "I handle both UI structure and frontend development to deliver complete production-ready interfaces.",
    },
    {
      question: "How long does a typical landing page take?",
      answer:
        "Most SaaS landing pages are completed within 3–5 days depending on project complexity.",
    },
    {
      question: "Can you build full-stack SaaS applications?",
      answer:
        "Yes. I also work with Node.js, Express, and MongoDB for complete SaaS product development.",
    },
    {
      question: "Do you optimize for performance and responsiveness?",
      answer:
        "Absolutely. Every project is optimized for responsiveness, accessibility, and Lighthouse performance.",
    },
    {
      question: "Can you redesign an existing SaaS product?",
      answer:
        "Yes. I can redesign outdated SaaS interfaces and improve onboarding, UX clarity, and usability.",
    },
  ];

  // ================= PARTICLES =================
  const particles = useMemo(() => {
    return Array.from({ length: 160 }).map(() => ({
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      duration: 10 + Math.random() * 12,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5,
    }));
  }, []);

  // ================= SCROLL REVEAL =================
  useEffect(() => {

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }

        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();

  }, []);

  return (
    <div className="app">

      {/* ================= BACKGROUND ================= */}
      <div className="dust-container">
        {particles.map((p, i) => (
          <span
            key={i}
            className="dust"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <div className="logo">
          NEXORA<span>UI</span>
        </div>

        <ul className="nav-links">
          <li>Work</li>
          <li>Approach</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>

        <button className="nav-btn">
          Hire Me
        </button>

      </nav>

      {/* ================= HERO ================= */}
      <header className="hero reveal">

        <div className="badge">
          SaaS Frontend Developer • React UI Specialist • MERN Stack Engineer
        </div>

        <h1>
          I design and build SaaS interfaces that turn product clarity into growth
        </h1>

        <p>
          I help SaaS founders and product teams transform complex ideas into
          modern, high-converting frontend experiences focused on usability,
          onboarding, and performance.
        </p>

        <div className="cta">
          <button className="primary">
            View Selected Work
          </button>

          <button className="secondary">
            Book a Call
          </button>
        </div>

        <div className="trust">
          Built for SaaS startups, founders, and product-focused teams
        </div>

      </header>

      {/* ================= VALUE ================= */}
      <section className="section reveal">

        <h2>
          What makes SaaS landing pages actually convert
        </h2>

        <div className="grid">

          <div className="card">
            Clear messaging that explains value in under 5 seconds
          </div>

          <div className="card">
            UX structure aligned with user decision flow
          </div>

          <div className="card">
            Trust-first design that reduces friction and hesitation
          </div>

          <div className="card">
            Performance-optimized UI for instant interaction
          </div>

        </div>

      </section>

      {/* ================= APPROACH ================= */}
      <section className="section reveal">

        <h2>
          How I approach SaaS product design
        </h2>

        <div className="grid">

          <div className="card">
            I design systems, not just pages
          </div>

          <div className="card">
            Every layout is built around user intent
          </div>

          <div className="card">
            Clarity always takes priority over decoration
          </div>

          <div className="card">
            Frontend architecture designed for scale
          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}
      <section className="stats reveal">

        <div className="stat">
          <h3>40+</h3>
          <p>SaaS UI systems delivered</p>
        </div>

        <div className="stat">
          <h3>90+</h3>
          <p>Performance Lighthouse scores</p>
        </div>

        <div className="stat">
          <h3>3–5 Days</h3>
          <p>Average delivery time</p>
        </div>

        <div className="stat">
          <h3>React + MERN</h3>
          <p>Modern frontend architecture</p>
        </div>

      </section>

      {/* ================= PROCESS ================= */}
      <section className="section reveal">

        <h2>
          My process
        </h2>

        <div className="grid">

          <div className="card">
            Understand product, users, and positioning
          </div>

          <div className="card">
            Design UX structure and conversion flow
          </div>

          <div className="card">
            Build scalable React component systems
          </div>

          <div className="card">
            Optimize for speed, clarity, and usability
          </div>

        </div>

      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="experience reveal">

        <div className="experience-left">

         <p className="mini-title">
  WHY PRODUCT TEAMS TRUST ME
</p>

<h2 style={{marginTop:"70px"}}>
  Designing high -performance  SaaS interfaces focused   on clarity, scale, and conversion
</h2>
<br />
<br />
{/* <h2 style={{lineBreak:"anywhere"}}>
  Designing high- performance  SaaS interfaces focused   on clarity, scale, and conversion
</h2> */}

        </div>

        <div className="experience-right">

          <div className="experience-card">

            <h3>
              Conversion-first thinking
            </h3>

            <p>
              Every interface is designed to improve clarity,
              onboarding, engagement, and user confidence.
            </p>

          </div>

          <div className="experience-card">

            <h3>
              Scalable React architecture
            </h3>

            <p>
              Clean frontend systems built for scalability,
              maintainability, and performance.
            </p>

          </div>

          <div className="experience-card">

            <h3>
              Modern SaaS UI quality
            </h3>

            <p>
              Interfaces inspired by premium SaaS products
              with clean visual direction and usability.
            </p>

          </div>

        </div>

      </section>

      {/* ================= STACK ================= */}
      <section className="section reveal">

        <h2>
          SaaS engineering stack
        </h2>

        <div className="grid">

          <div className="card">
            React — scalable frontend systems
          </div>

          <div className="card">
            Node.js — backend API architecture
          </div>

          <div className="card">
            MongoDB — flexible data modeling
          </div>

          <div className="card">
            Express — REST API development
          </div>

        </div>

      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="section reveal">

        <h2>
          Client feedback
        </h2>

        <p className="testimonial">
          “The redesign significantly improved clarity in our SaaS onboarding
          flow. Users understood the product faster, and engagement improved immediately.”
        </p>

      </section>

      {/* ================= FAQ ================= */}
      <section className="section reveal">

        <h2>
          Frequently asked questions
        </h2>

        <div className="faq-container">

          {faqs.map((faq, index) => (

            <div className="faq-item" key={index}>

              <button
                className="faq-question"
                onClick={() =>
                  setOpenFAQ(openFAQ === index ? null : index)
                }
              >

                <span>
                  {faq.question}
                </span>

                <div className={`plus-btn ${openFAQ === index ? "active" : ""}`}>
                  <span></span>
                  <span></span>
                </div>

              </button>

              <div
                className={`faq-answer ${
                  openFAQ === index ? "show" : ""
                }`}
              >

                <p>
                  {faq.answer}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="section reveal">

        <h2>
          Let’s build a SaaS product that feels clear, fast, and usable
        </h2>

        <p
          style={{
            color: "#aaa",
            marginTop: "10px",
          }}
        >
          If you need a frontend system or landing page that communicates
          value clearly and improves conversions, I can design and build it in React.
        </p>

        <div className="cta">

          <button className="primary">
            Start a Project
          </button>

          <button className="secondary">
            View Work
          </button>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
    <footer className="footer reveal">

  <div className="footer-logo">
    NEXORA<span>UI</span>
  </div>

  <p>
    SaaS Frontend Developer • React Engineer • MERN Stack Developer
  </p>

  <small>
    © 2026 NEXORAUI — Designed & Developed in React
  </small>

</footer>

    </div>
  );
}
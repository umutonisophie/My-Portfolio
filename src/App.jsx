import "./App.css";

const capabilities = [
  {
    number: "01",
    title: "Cybersecurity",
    description:
      "Security assessment, penetration testing, ethical hacking, SOC, GRC, vulnerability analysis, and security-focused engineering.",
  },
  {
    number: "02",
    title: "Software Engineering",
    description:
      "Modern frontend and backend systems using React, TypeScript, JavaScript, Python, APIs, databases, and scalable architecture.",
  },
  {
    number: "03",
    title: "AI & Data",
    description:
      "Machine learning, data science, analytics, intelligent systems, automation, and practical AI applications.",
  },
  {
    number: "04",
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, containers, CI/CD, deployment, monitoring, reliability, and engineering practices.",
  },
];

const securityTools = [
  "Burp Suite",
  "Nmap",
  "OWASP ZAP",
  "Metasploit",
  "Wireshark",
];

const projects = [
  {
    number: "01",
    type: "CYBERSECURITY • ENTREPRENEURSHIP",
    title: "SOHI",
    description:
      "A real cybersecurity business founded to help organizations strengthen their security posture through practical security services.",
    details: [
      "Penetration Testing",
      "SOC",
      "GRC",
      "Ethical Hacking",
      "Security Assessment",
    ],
  },
  {
    number: "02",
    type: "FULL-STACK • BUSINESS TECHNOLOGY",
    title: "SME POS",
    description:
      "A point-of-sale system created for small businesses in Rwanda that needed accessible digital tools to manage everyday business operations.",
    details: [
      "React",
      "Python",
      "Business Systems",
      "Database",
      "Full-Stack",
    ],
  },
  {
    number: "03",
    type: "SOFTWARE ENGINEERING • INSTITUTIONAL",
    title: "DIGITAL LIBRARY",
    description:
      "A digital library solution developed for an institution to improve access to and management of library resources.",
    details: [
      "Application Development",
      "Database",
      "User Workflows",
      "Information Management",
    ],
  },
];

const additionalProjects = [
  "Tron Duel",
  "Car Dealership Platform",
  "AI / Machine Learning",
  "Data Science",
];

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVIGATION ================= */}

      <header className="navbar">
        <a href="#home" className="brand">
          <div className="brand-mark">SU</div>

          <div className="brand-text">
            <strong>SOPHIE UMUTONI</strong>
            <span>CYBERSECURITY ENGINEER</span>
          </div>
        </a>

        <nav className="navigation">
          <a href="#home" className="active">
            Home
          </a>
          <a href="#work">Work</a>
          <a href="#security">Security</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="resume-button">
          Resume
          <span>↓</span>
        </a>
      </header>

      {/* ================= HERO ================= */}

      <main>

        <section id="home" className="hero">

          <div className="hero-background-grid"></div>

          <div className="hero-content">

            <div className="hero-label">
              <span></span>
              CYBERSECURITY ENGINEER
              <b>•</b>
              SOFTWARE ENGINEER
              <b>•</b>
              PROBLEM SOLVER
            </div>

            <h1>
              I SECURE
              <br />
              <span>SYSTEMS.</span>
              <br />
              I BUILD
              <br />
              <strong>SOLUTIONS.</strong>
            </h1>

            <p className="hero-description">
              I'm <strong>Sophie Umutoni</strong>, a cybersecurity engineer
              and software developer building secure, practical, and
              intelligent technology for real-world problems.
            </p>

            <div className="hero-buttons">
              <a href="#work" className="primary-button">
                Explore My Work
                <span>→</span>
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect
                <span>↗</span>
              </a>
            </div>

            <div className="social-row">
              <span>FIND ME ON</span>

              <a href="#" aria-label="LinkedIn">
                in
              </a>

              <a href="#" aria-label="GitHub">
                GH
              </a>

              <a href="#" aria-label="WhatsApp">
                WA
              </a>

              <a href="#" aria-label="Instagram">
                IG
              </a>
            </div>

          </div>

          {/* HERO SECURITY PANEL */}

          <div className="hero-visual">

            <div className="globe-effect">
              <div className="globe-ring ring-one"></div>
              <div className="globe-ring ring-two"></div>
              <div className="globe-ring ring-three"></div>

              <div className="shield">
                <div className="shield-symbol">◆</div>
              </div>

              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>

              <div className="node node-one"></div>
              <div className="node node-two"></div>
              <div className="node node-three"></div>
              <div className="node node-four"></div>
            </div>

            <div className="focus-panel">

              <div className="panel-heading">
                <span>◆</span>
                <strong>FOCUS AREAS</strong>
              </div>

              <div className="focus-list">
                <div>
                  <span>01</span>
                  Penetration Testing
                </div>

                <div>
                  <span>02</span>
                  SOC & Threat Monitoring
                </div>

                <div>
                  <span>03</span>
                  GRC & Risk Management
                </div>

                <div>
                  <span>04</span>
                  Ethical Hacking
                </div>

                <div>
                  <span>05</span>
                  Secure Software
                </div>
              </div>

              <div className="panel-divider"></div>

              <div className="panel-heading tools-heading">
                <span>◆</span>
                <strong>SECURITY TOOLKIT</strong>
              </div>

              <div className="tools-list">
                {securityTools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>

            </div>

          </div>

        </section>

        {/* ================= INTRO STRIP ================= */}

        <section className="impact-strip">

          <div>
            <strong>CYBERSECURITY</strong>
            <span>Security-first thinking</span>
          </div>

          <div>
            <strong>SOFTWARE</strong>
            <span>Practical engineering</span>
          </div>

          <div>
            <strong>AI / DATA</strong>
            <span>Intelligent systems</span>
          </div>

          <div>
            <strong>CLOUD</strong>
            <span>Modern infrastructure</span>
          </div>

          <div>
            <strong>AFRICA → GLOBAL</strong>
            <span>Built for impact</span>
          </div>

        </section>

        {/* ================= ABOUT ================= */}

        <section id="about" className="about section">

          <div className="section-tag">
            01 <span>/</span> ABOUT ME
          </div>

          <div className="about-layout">

            <div className="about-heading">
              <h2>
                SECURITY
                <br />
                <span>MEETS</span>
                <br />
                ENGINEERING.
              </h2>
            </div>

            <div className="about-content">

              <p className="large-text">
                I don't see cybersecurity and software development as
                separate disciplines.
              </p>

              <p>
                I build technology with security in mind from the beginning.
                My experience spans cybersecurity, full-stack development,
                business systems, AI, data, and cloud technologies.
              </p>

              <p>
                I founded <strong>SOHI</strong>, a cybersecurity company,
                where I work across penetration testing, ethical hacking,
                SOC, GRC, and security assessment.
              </p>

              <p>
                I've also built practical software for real-world needs,
                including a POS system for small businesses in Rwanda and a
                digital library for an institution.
              </p>

              <div className="about-highlight">
                <span>MY APPROACH</span>

                <strong>
                  Understand the problem.
                  <br />
                  Engineer the solution.
                  <br />
                  Secure the system.
                </strong>
              </div>

            </div>

          </div>

        </section>

        {/* ================= CAPABILITIES ================= */}

        <section id="skills" className="capabilities section">

          <div className="section-tag">
            02 <span>/</span> CAPABILITIES
          </div>

          <div className="section-header">

            <h2>
              WHAT I
              <br />
              <span>BUILD.</span>
            </h2>

            <p>
              A multidisciplinary engineering profile designed for modern
              security, software, data, and infrastructure challenges.
            </p>

          </div>

          <div className="capability-grid">

            {capabilities.map((capability) => (
              <article className="capability-card" key={capability.number}>

                <span className="card-number">
                  {capability.number}
                </span>

                <h3>{capability.title}</h3>

                <p>{capability.description}</p>

                <span className="card-arrow">↗</span>

              </article>
            ))}

          </div>

        </section>

        {/* ================= WORK ================= */}

        <section id="work" className="work section">

          <div className="section-tag">
            03 <span>/</span> SELECTED WORK
          </div>

          <div className="section-header">

            <h2>
              REAL
              <br />
              <span>PROJECTS.</span>
            </h2>

            <p>
              Projects that demonstrate how I approach security,
              engineering, business problems, and product development.
            </p>

          </div>

          <div className="project-grid">

            {projects.map((project) => (
              <article className="project-card" key={project.number}>

                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-type">
                  {project.type}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">

                  {project.details.map((detail) => (
                    <span key={detail}>
                      {detail}
                    </span>
                  ))}

                </div>

                <button className="case-study-button">
                  View Case Study
                  <span>→</span>
                </button>

              </article>
            ))}

          </div>

          <div className="additional-work">

            <span>MORE WORK</span>

            <div>
              {additionalProjects.map((project) => (
                <span key={project}>{project}</span>
              ))}
            </div>

          </div>

        </section>

        {/* ================= SECURITY ================= */}

        <section id="security" className="security section">

          <div className="section-tag">
            04 <span>/</span> SECURITY
          </div>

          <div className="security-layout">

            <div className="security-heading">

              <h2>
                THINK LIKE
                <br />
                <span>AN ATTACKER.</span>
              </h2>

              <p>
                Security starts with understanding how systems can fail.
                I approach security assessments by identifying attack
                surfaces, validating vulnerabilities responsibly, analyzing
                risk, and helping organizations improve their defenses.
              </p>

            </div>

            <div className="security-terminal">

              <div className="terminal-header">
                <span></span>
                <span></span>
                <span></span>

                <strong>security_assessment</strong>
              </div>

              <div className="terminal-content">

                <p>
                  <i>$</i> reconnaissance
                </p>

                <span>→ mapping attack surface...</span>

                <p>
                  <i>$</i> vulnerability_scan
                </p>

                <span>→ analyzing application surface...</span>

                <p>
                  <i>$</i> validation
                </p>

                <span>→ testing identified findings...</span>

                <p>
                  <i>$</i> report
                </p>

                <span className="success">
                  → security assessment complete
                </span>

              </div>

            </div>

          </div>

          <div className="security-method">

            <div>
              <strong>01</strong>
              <span>RECON</span>
            </div>

            <b>→</b>

            <div>
              <strong>02</strong>
              <span>ASSESS</span>
            </div>

            <b>→</b>

            <div>
              <strong>03</strong>
              <span>VALIDATE</span>
            </div>

            <b>→</b>

            <div>
              <strong>04</strong>
              <span>REPORT</span>
            </div>

            <b>→</b>

            <div>
              <strong>05</strong>
              <span>REMEDIATE</span>
            </div>

            <b>→</b>

            <div>
              <strong>06</strong>
              <span>RETEST</span>
            </div>

          </div>

        </section>

        {/* ================= TECH STACK ================= */}

        <section className="technology section">

          <div className="section-tag">
            05 <span>/</span> TECHNOLOGY
          </div>

          <div className="technology-heading">

            <h2>
              THE
              <br />
              <span>STACK.</span>
            </h2>

            <p>
              Tools are important. Understanding when and why to use them
              is more important.
            </p>

          </div>

          <div className="technology-cloud">

            <span className="large">Python</span>
            <span>React</span>
            <span className="large">JavaScript</span>
            <span>TypeScript</span>
            <span>Java</span>
            <span className="large">Node.js</span>
            <span>FastAPI</span>
            <span>PostgreSQL</span>
            <span>MongoDB</span>
            <span>Redis</span>
            <span>Docker</span>
            <span className="large">AWS</span>
            <span>Kubernetes</span>
            <span>SQL</span>
            <span>Machine Learning</span>
            <span>Data Science</span>
            <span>REST APIs</span>
            <span>GraphQL</span>
            <span>Git</span>
            <span>CI/CD</span>

          </div>

        </section>

        {/* ================= CONTACT ================= */}

        <section id="contact" className="contact section">

          <div className="contact-inner">

            <div className="section-tag">
              06 <span>/</span> CONTACT
            </div>

            <h2>
              LET'S BUILD
              <br />
              <span>WHAT'S NEXT.</span>
            </h2>

            <p>
              Open to opportunities in cybersecurity, software engineering,
              backend engineering, AI/ML, data, cloud, and security-focused
              technology.
            </p>

            <div className="contact-actions">

              <a
                href="mailto:your-email@example.com"
                className="primary-button"
              >
                Start a Conversation
                <span>↗</span>
              </a>

              <a
                href="#home"
                className="secondary-button"
              >
                Back to Top
                <span>↑</span>
              </a>

            </div>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-brand">
          <strong>SOPHIE UMUTONI</strong>
          <span>Cybersecurity Engineer • Software Engineer</span>
        </div>

        <div className="footer-links">
          <a href="#work">Work</a>
          <a href="#security">Security</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-copy">
          © {new Date().getFullYear()} Sophie Umutoni
        </div>

      </footer>

    </div>
  );
}

export default App;
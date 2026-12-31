import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import NavBar from "@/components/NavBar";
import SectionHeading from "@/components/SectionHeading";
import TerminalPanel from "@/components/TerminalPanel";
import ProjectCard from "@/components/ProjectCard";
import {
  currentlyLearning,
  education,
  experience,
  highlights,
  profile,
  projects,
  skills,
} from "@/lib/portfolio";

export default function Home() {
  return (
    <>
      <NavBar resumeUrl={profile.resumeUrl} />

      <main>
        {/* HERO SECTION */}
        <section className="hero shell" id="home">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              {profile.availability}
            </div>

            <p className="hero-kicker">HELLO, WORLD. I&apos;M</p>

            <h1>Shailesh Sharma K</h1>

            <h2>
              {profile.role}
              <span className="accent-dot">.</span>
            </h2>

            <p className="hero-description">{profile.summary}</p>

            <div className="hero-location">
              <MapPin size={15} />
              {profile.location}
            </div>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work
                <ArrowRight size={16} />
              </a>
              <a
                className="button button-secondary"
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Let's connect",
                )}`}
              >
                Get in touch
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="social-links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                GitHub
                <ArrowUpRight size={12} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="linkedin-icon">in</span>
                LinkedIn
                <ArrowUpRight size={12} />
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={15} />
                Email
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" aria-hidden="true" />
            <div className="visual-label">
              <span>01</span> / DEVELOPER PROFILE
            </div>
            <TerminalPanel currentFocus={currentlyLearning} />
            <div className="floating-note">
              <Sparkles size={15} />
              Always curious. Always building.
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* HIGHLIGHTS */}
        <section className="stats-strip" aria-label="Highlights">
          <div className="stats-grid">
            {highlights.map((item) => (
              <div className="stat" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
            <div className="stat stat-note">
              <strong>01</strong>
              <span>Curious mind, practical approach</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section shell" id="about">
          <SectionHeading
            eyebrow="ABOUT ME"
            title="More builder than talker."
          />

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                Computer science graduate focused on backend engineering, clean
                APIs, and dependable full-stack applications.
              </p>
              <p>
                I like understanding how things work behind the interface —
                readable code, clear API contracts, and sensible data models.
              </p>

              {currentlyLearning.length > 0 ? (
                <div className="about-callout">
                  <Code2 size={19} />
                  <span>Current learning path</span>
                  <strong>{currentlyLearning.join(" · ")}</strong>
                </div>
              ) : null}
            </div>

            <div className="about-side">
              <div className="about-side-card">
                <span className="side-label">WHAT I ENJOY</span>
                <strong>Backend engineering</strong>
                <p>
                  APIs, authentication, data modelling, and reliable application
                  logic.
                </p>
              </div>
              <div className="about-side-card">
                <span className="side-label">HOW I WORK</span>
                <strong>Learn by building</strong>
                <p>
                  Understand the problem, build a practical solution, test it,
                  and improve it.
                </p>
              </div>
              <div className="about-side-card">
                <span className="side-label">OPEN TO</span>
                <strong>Developer opportunities</strong>
                <p>Backend, full-stack, and software developer roles.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section section-alt" id="projects">
          <div className="shell">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Things I've built."
              description="A selection of applications and automation workflows from my learning and development journey."
            />

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.number} project={project} />
              ))}
            </div>

            <div className="section-bottom-link">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Find me on GitHub
                <ArrowUpRight size={15} />
              </a>
              <span>More work and code samples can be shared on request.</span>
            </div>
          </div>
        </section>

        {/* EXPERIENCE AND EDUCATION */}
        <section className="section shell" id="experience">
          <SectionHeading
            eyebrow="MY JOURNEY"
            title="Experience & Education."
            description="My professional experience so far, alongside the academic foundation that got me started."
          />

          <div className="journey-grid">
            <div className="timeline">
              <div className="timeline-heading">
                <BriefcaseBusiness size={17} />
                EXPERIENCE
              </div>

              {experience.map((item) => (
                <article className="timeline-item" key={item.company}>
                  <div className="timeline-marker" aria-hidden="true">
                    <span />
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-top">
                      <span className="timeline-period">{item.period}</span>
                      <span className="internship-label">{item.location}</span>
                    </div>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                    <p>{item.description}</p>
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="tag-list">
                      {item.stack.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="education-card">
              <div className="education-icon">
                <GraduationCap size={23} />
              </div>
              <span className="side-label">EDUCATION</span>
              <h3>{education.degree}</h3>
              <h4>{education.institution}</h4>
              <p>{education.location}</p>
              <div className="education-bottom">
                <span>{education.period}</span>
                <strong>{education.score}</strong>
              </div>
            </aside>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section section-alt" id="skills">
          <div className="shell">
            <SectionHeading
              eyebrow="MY TOOLBOX"
              title="Technologies I work with."
              description="Tools and technologies I have used across internships, projects, and continued learning."
            />

            <div className="skills-layout">
              <div className="skills-grid">
                {skills.map((group, index) => (
                  <div className="skill-card" key={group.group}>
                    <div className="skill-card-top">
                      <span>0{index + 1}</span>
                      <h3>{group.group}</h3>
                    </div>
                    <div className="tag-list">
                      {group.items.map((skill) => (
                        <span className="tag skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="learning-card">
                <span className="side-label">CURRENTLY LEARNING</span>
                <h3>Growing one concept at a time.</h3>
                <p>
                  Strengthening fundamentals and exploring tools that help me
                  design better backend systems.
                </p>
                <div className="learning-list">
                  {currentlyLearning.map((item) => (
                    <span key={item}>
                      <span className="learning-dot" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section shell" id="contact">
          <div className="contact-card">
            <div className="contact-orb" aria-hidden="true" />
            <div className="contact-layout">
              <div className="contact-copy">
                <span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span>
                <h2>
                  Let&apos;s build
                  <br />
                  <span>something useful.</span>
                </h2>
                <p>
                  I&apos;m currently exploring backend and full-stack developer
                  opportunities. If you think there could be a fit, I&apos;d be
                  happy to connect.
                </p>
                <a
                  className="button button-secondary"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    "Let's connect",
                  )}`}
                >
                  Say Hello
                  <Send size={15} />
                </a>

                <div className="contact-details">
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={15} />
                    {profile.email}
                  </a>
                  {profile.phone ? (
                    <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                      <Phone size={15} />
                      {profile.phone}
                    </a>
                  ) : null}
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer shell">
        <a className="brand" href="#home">
          <span className="brand-mark">S.</span>
          <span>
            shailesh<span className="brand-muted">.dev</span>
          </span>
        </a>
        <span>Designed &amp; built by Shailesh Sharma K</span>
        <a href="#home">Back to top ↑</a>
        <span className="copyright">© 2026 Shailesh Sharma K</span>
      </footer>
    </>
  );
}

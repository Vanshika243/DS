const projects = [
  { name: "Finova Mobile App", type: "UX Strategy", year: "2026" },
  { name: "Kite Analytics", type: "Dashboard Design", year: "2025" },
  { name: "Noma Studio", type: "Brand System", year: "2025" },
];

const services = ["Product design", "Design systems", "No-code prototypes", "Brand identity"];

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Aarav Mehta home">
          AM
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:hello@aarav.design">
          Let&apos;s talk
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Available for select projects</p>
          <h1>Designing calm digital products for ambitious teams.</h1>
          <p className="intro">
            I&apos;m Aarav Mehta, a product designer shaping polished web and mobile
            experiences from early idea to launch-ready interface.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">
              View work
            </a>
            <a className="secondary-button" href="mailto:hello@aarav.design">
              hello@aarav.design
            </a>
          </div>
        </div>

        <div className="profile-panel" aria-label="Profile summary">
          <div className="portrait-wrap">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"
              alt="Portrait of a smiling creative professional"
            />
          </div>
          <div className="profile-card">
            <span className="status-dot" aria-hidden="true" />
            <div>
              <strong>Aarav Mehta</strong>
              <p>Product Designer based in Bengaluru</p>
            </div>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Experience metrics">
        <div>
          <strong>8+</strong>
          <span>Years designing products</span>
        </div>
        <div>
          <strong>42</strong>
          <span>Launches with founders</span>
        </div>
        <div>
          <strong>14</strong>
          <span>Design systems shipped</span>
        </div>
      </section>

      <section className="content-grid">
        <div className="section-block" id="services">
          <p className="section-kicker">What I do</p>
          <h2>Useful, sharp, and easy-to-ship design support.</h2>
          <div className="service-list">
            {services.map((service) => (
              <span key={service}>{service}</span>
            ))}
          </div>
        </div>

        <div className="section-block work-block" id="work">
          <p className="section-kicker">Selected work</p>
          <h2>Recent collaborations</h2>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.name}>
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>
                <span>{project.year}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div>
          <p className="section-kicker">Start a project</p>
          <h2>Have a product idea that needs a clean first impression?</h2>
        </div>
        <a className="primary-button" href="mailto:hello@aarav.design">
          Get in touch
        </a>
      </section>
    </main>
  );
}

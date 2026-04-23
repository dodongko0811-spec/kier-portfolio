import React, { useMemo, useState } from 'react';

const projects = [
  {
    title: 'StreetKings Auto Painting & Detailing Center',
    category: 'Client Site',
    year: '2026',
    link: 'https://streetkingsph.com/',
    description:
      'A WordPress business website for an auto painting and detailing center in Bacoor, built to support service discovery, lead generation, and stronger Google visibility through SEO optimization.',
    bullets: [
      'Built the site in WordPress and structured the content for easy updates.',
      'Organized the services into clear sections so visitors can quickly find what they need.',
      'Optimized on-page SEO for local search visibility and better Google ranking potential.',
    ],
    seo: ['auto painting Bacoor', 'ceramic coating', 'paint protection film', 'detailing services', 'repainting services'],
    results: 'Focused on improving local discoverability and making it easier for customers to contact the shop.',
    note: 'My first project, built in WordPress and optimized for SEO.',
  },
  {
    title: 'PrimeSteps Learning Hub',
    category: 'Client Site',
    year: '2026',
    description:
      'A website for a learning hub in Pasig, built in GoDaddy Website Builder with custom HTML code to support program discovery and contact.',
    bullets: [
      'Built the site in GoDaddy Website Builder and extended it with custom HTML sections.',
      'Structured the layout for parents to quickly understand the program and get in touch.',
      'Kept the presentation simple and accessible so the learning hub feels welcoming and clear.',
    ],
    results: 'Focused on making the hub easier to browse, contact, and present to local families.',
    note: 'A client site built with GoDaddy Website Builder and custom HTML support.',
  },
  {
    title: 'B&W Customized Furnitures',
    category: 'Client Site',
    year: '2025',
    description:
      'A custom furniture website in Cebu, built with WordPress, custom HTML, and JavaScript to showcase modular cabinetry and drive inquiries.',
    bullets: [
      'Built the site on WordPress and extended the layout with custom HTML sections.',
      'Used JavaScript for interactive touches and a smoother browsing experience.',
      'Structured the content to present services, working hours, and contact details clearly.',
    ],
    note: 'A client site built with WordPress, custom HTML, and JavaScript support.',
  },
  {
    title: 'Hire Tax Advocates',
    category: 'Client Site',
    year: '2025',
    description:
      'A WordPress coming-soon site for a tax advocacy brand, set up as a maintenance landing page while the full website is prepared.',
    bullets: [
      'Set up the maintenance landing page in WordPress.',
      'Kept the page simple so the brand could go live while the full site is in progress.',
      'Created a clear holding experience for visitors during the build stage.',
    ],
    note: 'A WordPress maintenance page for a tax advocacy brand while the full site is prepared.',
  },
  {
    title: 'BrightPath Learning Center',
    category: 'Practice Site',
    year: '2026',
    link: 'https://brightpath-learning-center.web.app/',
    description:
      'A React learning center concept connected to Firebase and GitHub, with AI-assisted build work for tutoring content and SEO-friendly structure.',
    bullets: [
      'Built the site in React and connected the project to Firebase hosting.',
      'Used GitHub for version control and deployment workflow.',
      'Practiced AI-assisted development while shaping the tutoring content and page structure.',
    ],
    note: 'A practice project built in React, Firebase, and GitHub with AI-assisted workflow.',
  },
  {
    title: 'Soluna Cafe',
    category: 'Practice Site',
    year: '2026',
    link: 'https://soluna-cafe-web-20260417.web.app/',
    description:
      'A React café concept hosted on Firebase and tracked in GitHub, developed with AI support to practice modern frontend workflows.',
    bullets: [
      'Built the concept in React and deployed it through Firebase.',
      'Managed the source code in GitHub as part of the workflow.',
      'Practiced AI-assisted development for layout, content, and presentation.',
    ],
    note: 'A practice project built in React, Firebase, and GitHub with AI-assisted workflow.',
  },
  {
    title: 'More Work Coming Soon',
    category: 'Future Work',
    year: '2024',
    description: 'A placeholder for the next portfolio piece as more client and practice work is added.',
  },
];

const filters = ['All', 'Client Site', 'Practice Site', 'Future Work', 'Web App', 'Landing Page', 'Product UI', 'E-commerce'];

const projectLegend = [
  { label: 'Client sites', tone: 'legend-client' },
  { label: 'Practice projects', tone: 'legend-practice' },
  { label: 'Future work', tone: 'legend-future' },
];

const experience = [
  {
    year: '2024 - Present',
    role: 'Freelance Web Developer',
    company: 'Independent',
    description:
      'Building custom React experiences for startups, founders, and small businesses that need thoughtful UI and reliable delivery.',
  },
  {
    year: '2022 - 2024',
    role: 'Frontend Developer',
    company: 'Digital Studio',
    description:
      'Delivered client websites and product interfaces with a focus on accessibility, performance, and maintainable code.',
  },
  {
    year: '2020 - 2022',
    role: 'UI Developer',
    company: 'Product Team',
    description:
      'Translated design systems into production-ready React components and helped sharpen the visual language across the app.',
  },
  {
    year: '2018 - 2020',
    role: 'Junior Developer',
    company: 'Agency Work',
    description:
      'Learned the craft through fast-moving builds, landing pages, and iterative work across multiple client industries.',
  },
];

const principles = [
  {
    title: 'Clean Structure',
    description: 'I build interfaces with a clear hierarchy so the experience feels easy to scan and pleasant to use.',
  },
  {
    title: 'Performance First',
    description: 'Fast load times, lean components, and responsive behavior are part of the design, not an afterthought.',
  },
  {
    title: 'Practical Polish',
    description: 'I like interfaces that feel refined without becoming fragile, so teams can keep shipping with confidence.',
  },
];

const articles = [
  {
    title: 'What Makes a Great Developer Portfolio',
    category: 'Career',
    date: 'Apr 14, 2026',
    excerpt: 'A strong portfolio is less about showing everything and more about presenting the right work with a clear point of view.',
  },
  {
    title: 'Designing for Mobile Without Compromise',
    category: 'Frontend',
    date: 'Mar 29, 2026',
    excerpt: 'Mobile layouts should feel intentional, not like a compressed desktop view. Spacing, hierarchy, and touch targets matter.',
  },
  {
    title: 'How I Think About React Components',
    category: 'Engineering',
    date: 'Feb 10, 2026',
    excerpt: 'Good components are simple to read, easy to reuse, and flexible enough to survive future product changes.',
  },
];

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <div className={`reveal ${className}`} style={{ '--delay': `${delay}s` }}>
      {children}
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState('All');

  const visibleProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" />
          <span>Kier Anticuando</span>
        </div>
        <nav className="nav">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <Reveal>
              <SectionLabel>Portfolio</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h1>
                I build <span>web experiences</span> that feel polished, fast, and easy to use.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="hero-text">
                I&apos;m a web developer focused on React interfaces, modern frontend systems, and thoughtful UI
                details that make products stand out.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="hero-actions">
                <a className="button button-solid" href="#projects">
                  View Projects
                </a>
                <a className="button button-ghost" href="#contact">
                  Let&apos;s Talk
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="hero-panel-wrap">
            <aside className="hero-panel">
              <div className="hero-panel-top">
                <span>Available for freelance</span>
                <span>React / UI / Frontend</span>
              </div>

              <div className="hero-visual">
                <div className="hero-visual-orb hero-visual-orb-one" />
                <div className="hero-visual-orb hero-visual-orb-two" />
                <div className="hero-visual-window">
                  <div className="window-bar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="window-layout">
                    <div className="window-layout-main">
                      <strong>React UI</strong>
                      <span>Design systems, marketing pages, product flows</span>
                    </div>
                    <div className="window-layout-side">
                      <span>0 1</span>
                      <span>0 2</span>
                      <span>0 3</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-code">
                <div className="code-line">
                  <span className="code-key">stack</span>
                  <span className="code-value">React, TypeScript, Vite, CSS, Framer Motion</span>
                </div>
                <div className="code-line">
                  <span className="code-key">focus</span>
                  <span className="code-value">responsive layouts, accessibility, performance</span>
                </div>
                <div className="code-line">
                  <span className="code-key">style</span>
                  <span className="code-value">editorial, calm, high-contrast, detail-driven</span>
                </div>
              </div>

              <div className="hero-metric">
                <div>
                  <strong>25+</strong>
                  <span>Projects shipped</span>
                </div>
                <div>
                  <strong>4+</strong>
                  <span>Years building UI</span>
                </div>
              </div>
            </aside>
          </Reveal>
        </section>

        <section className="stats">
          <Reveal>
            <div className="stat">
              <strong>25+</strong>
              <span>Projects completed</span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="stat">
              <strong>12</strong>
              <span>Happy clients</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="stat">
              <strong>98%</strong>
              <span>Responsive coverage</span>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="stat">
              <strong>100%</strong>
              <span>React-based builds</span>
            </div>
          </Reveal>
        </section>

        <section id="projects" className="section section-muted">
          <div className="section-header">
            <div>
              <SectionLabel>Projects</SectionLabel>
              <h2>Selected work</h2>
            </div>
            <p>
              Real client sites, practice builds, and future work are labeled separately so you can scan the portfolio by type.
            </p>
          </div>

          <div className="project-legend" aria-label="Project categories">
            {projectLegend.map((item) => (
              <span key={item.label} className={`project-legend-chip ${item.tone}`}>
                {item.label}
              </span>
            ))}
          </div>

          <div className="filters" aria-label="Project filters">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={item === filter ? 'filter active' : 'filter'}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <Reveal delay={index * 0.06} key={project.title}>
                <article className="project-card">
                  <div className="project-visual">
                    <div className="project-glow" />
                    <div className="project-badge">{project.category}</div>
                    {project.title === 'StreetKings Auto Painting & Detailing Center' ? (
                      <div className="stack-badge">WordPress + SEO</div>
                    ) : null}
                    <div className="project-window">
                      <div className="window-bar">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="window-grid">
                        <div />
                        <div />
                        <div />
                        <div />
                      </div>
                    </div>
                    {project.title === 'StreetKings Auto Painting & Detailing Center' ? (
                      <div className="before-after">
                        <div className="comparison-card comparison-before">
                          <span>Before</span>
                          <strong>Service discovery was harder</strong>
                        </div>
                        <div className="comparison-card comparison-after">
                          <span>After</span>
                          <strong>Clear services, SEO, and contact flow</strong>
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <div className="project-meta">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      {project.bullets?.length ? (
                        <div className="project-case-study">
                          {project.note ? <p className="project-note">{project.note}</p> : null}
                          {project.category === 'Practice Site' ? (
                            <h4>Practice stack</h4>
                          ) : null}
                          <h4>What I did</h4>
                          <ul className="project-bullets">
                            {project.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                          {project.results ? (
                            <p className="project-results">
                              <strong>Results focus:</strong> {project.results}
                            </p>
                          ) : null}
                          {project.seo ? (
                            <>
                              <h4>SEO keywords targeted</h4>
                              <div className="seo-tags">
                                {project.seo.map((keyword) => (
                                  <span key={keyword} className="seo-tag">
                                    {keyword}
                                  </span>
                                ))}
                              </div>
                            </>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                    <div className="project-meta-right">
                      <span className="project-year">{project.year}</span>
                      {project.link ? (
                        <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                          View live site
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-header">
            <div>
              <SectionLabel>About</SectionLabel>
              <h2>Web developer with a design eye</h2>
            </div>
              <p>
                I enjoy translating ideas into interfaces that feel sharp, readable, and human. The best work usually comes from balancing creative direction with solid frontend execution.
              </p>
              <p>
                StreetKings was my first project, and it taught me how much a well-built WordPress site and solid SEO can help a local business get discovered.
              </p>
          </div>

          <div className="about-grid">
            <Reveal>
              <div className="portrait-card">
                <div className="portrait-shell">
                  <div className="portrait-orb one" />
                  <div className="portrait-orb two" />
                  <div className="portrait-orb three" />
                  <div className="portrait-card-inner">
                    <span>Frontend</span>
                    <strong>React Developer</strong>
                    <p>Interfaces, component systems, and performance-focused UI.</p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="about-copy">
                <h3>I build for clarity, not clutter.</h3>
                <p>
                  My approach is simple: understand the goal, create a strong structure, and use motion and typography with restraint.
                </p>
                <p>
                  I&apos;m most comfortable working on landing pages, product dashboards, portfolios, and small app experiences where the details really matter.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="experience" className="section section-muted">
          <div className="section-header">
            <div>
              <SectionLabel>Experience</SectionLabel>
              <h2>Where I&apos;ve worked</h2>
            </div>
            <p>A timeline of the roles and environments that shaped how I approach frontend work today.</p>
          </div>

          <div className="timeline">
            {experience.map((item, index) => (
              <Reveal delay={index * 0.06} key={item.year}>
                <article className="timeline-row">
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-role">
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                  </div>
                  <div className="timeline-desc">
                    <p>{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header center">
            <div>
              <SectionLabel>Principles</SectionLabel>
              <h2>How I work</h2>
            </div>
          </div>

          <div className="principles-grid">
            {principles.map((item, index) => (
              <Reveal delay={index * 0.08} key={item.title}>
                <article className="principle-card">
                  <div className="principle-number">0{index + 1}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section section-muted">
          <div className="section-header">
            <div>
              <SectionLabel>Writing</SectionLabel>
              <h2>Thoughts on frontend craft</h2>
            </div>
            <p>Short notes on design, React, and the practical side of building for the web.</p>
          </div>

          <div className="article-grid">
            {articles.map((article, index) => (
              <Reveal delay={index * 0.08} key={article.title}>
                <article className="article-card">
                  <span className="article-category">{article.category}</span>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <div className="article-meta">
                    <span>{article.date}</span>
                    <span>Read more</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-banner">
          <Reveal delay={0.04}>
            <h2>Need a web developer?</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>Send a quick email and I&apos;ll get back to you.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <a className="button button-solid" href="mailto:kierwa0811@gmail.com">
              Email Me
            </a>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="contact-note">
              Practice projects are deployed on Firebase Hosting and tracked in GitHub.
            </p>
          </Reveal>
        </section>
      </main>
    </div>
  );
}

export default App;

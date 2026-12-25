import { lazy, Suspense, useEffect, useRef, useState, type ComponentType, type CSSProperties, type SVGProps } from 'react';
import BookingLink from './components/BookingLink';
import Counter from './components/Counter';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BrainIcon,
  CloseIcon,
  CubeIcon,
  LayersIcon,
  MenuIcon,
  MoonIcon,
  NetworkIcon,
  ScaleIcon,
  ShieldIcon,
  SunIcon,
  ZapIcon,
} from './components/Icons';

const ThreeScene = lazy(() => import('./components/ThreeScene'));

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const services: Array<{ title: string; description: string; icon: IconComponent; number: string }> = [
  {
    number: '01',
    title: 'AI Development',
    description: 'Build intelligent applications using machine learning, computer vision, and automation.',
    icon: BrainIcon,
  },
  {
    number: '02',
    title: 'IoT Solutions',
    description: 'Connect devices, collect data, and monitor operations in real time.',
    icon: NetworkIcon,
  },
  {
    number: '03',
    title: '3D Printing & Prototyping',
    description: 'Rapidly transform concepts into functional physical products.',
    icon: CubeIcon,
  },
];

type Project = {
  category: string;
  title: string;
  description: string;
  result: string;
  visual: 'monitoring' | 'vending' | 'prototype' | 'ledger';
  /** Public URL, when the project has one. Others offer a call instead. */
  link?: string;
};

const projects: Project[] = [
  {
    category: 'Fintech',
    title: 'CatatanAgen',
    description: 'Digital bookkeeping application for banking agents across BRILink, BNI46, and other agent banking networks.',
    result: 'Simplified daily transaction recording and reporting for banking agents.',
    visual: 'ledger',
    link: 'https://catatanagen.com',
  },
  {
    category: 'Industrial IoT',
    title: 'Industrial Monitoring Lite',
    description: 'Real-time machine monitoring platform for operational visibility and predictive maintenance.',
    result: 'Reduced response time to equipment anomalies by 40%.',
    visual: 'monitoring',
  },
  {
    category: 'Connected Commerce',
    title: 'Smart Vending Platform',
    description: 'Connected vending infrastructure with cashless payments, remote monitoring, and analytics.',
    result: 'Unified fleet operations across hundreds of endpoints.',
    visual: 'vending',
  },
  {
    category: 'Digital Fabrication',
    title: 'Rapid Prototype Development',
    description: 'Custom mechanical and electronic prototyping for startups and product teams.',
    result: 'Turned validated concepts into testable hardware in days.',
    visual: 'prototype',
  },
];

const advantages: Array<{ title: string; description: string; icon: IconComponent }> = [
  { title: 'End-to-End Development', description: 'Hardware, software, cloud, and AI under one roof.', icon: LayersIcon },
  { title: 'Rapid Execution', description: 'Move from concept to prototype quickly.', icon: ZapIcon },
  { title: 'Real Deployment Experience', description: 'Solutions built for real-world environments.', icon: ShieldIcon },
  { title: 'Scalable Architecture', description: 'Designed for growth and long-term maintenance.', icon: ScaleIcon },
];

const navItems = ['Services', 'Projects', 'Process', 'About'];

const process = [
  { number: '01', title: 'Discover', description: 'Understand business challenges and opportunities.' },
  { number: '02', title: 'Design', description: 'Create technical architecture and solution plans.' },
  { number: '03', title: 'Build', description: 'Develop hardware, software, and integrations.' },
  { number: '04', title: 'Deploy', description: 'Launch and validate in production.' },
  { number: '05', title: 'Improve', description: 'Optimize and scale continuously.' },
];

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="Indielab home">
      <img className="brand-logo" src="/logo-32.webp" alt="" aria-hidden="true" />
      <span>Indielab</span>
    </a>
  );
}

function HeroScene() {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 768px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateViewport = (event: MediaQueryListEvent) => setIsDesktop(event.matches);

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  if (!isDesktop) {
    return null;
  }

  return (
    <Suspense fallback={<div className="scene-loading" aria-hidden="true" />}>
      <ThreeScene />
    </Suspense>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  // Sections don't exist yet when the browser first resolves the URL hash.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    );

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('indielab-theme', next ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the theme still applies to this visit.
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#090b10' : '#ffffff');
  };

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="container header-inner">
          <Logo />

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((label) => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}
          </nav>

          <div className="header-actions">
            <button className="icon-button theme-button" type="button" onClick={toggleTheme} aria-label={dark ? 'Use light mode' : 'Use dark mode'}>
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <BookingLink className="button button-small button-primary header-cta">Start a Project</BookingLink>
            <button ref={menuButtonRef} className="icon-button menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu">
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          <nav className="container" aria-label="Mobile navigation">
            {navItems.map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <BookingLink className="button button-primary" onOpen={() => setMenuOpen(false)}>Start a Project</BookingLink>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy reveal is-visible">
              {/* <div className="eyebrow"><span className="status-dot" /> Independent technology studio</div> */}
              <h1>Building Intelligent Products for the Real World</h1>
              <p className="hero-description">Indielab combines AI, IoT, and digital fabrication to transform ideas into connected products, automated systems, and rapid prototypes.</p>
              <div className="hero-actions">
                <BookingLink className="button button-primary">Start a Project <ArrowUpRightIcon /></BookingLink>
                <a className="button button-secondary" href="#projects">View Our Work <ArrowRightIcon /></a>
              </div>
              <div className="hero-proof" aria-label="Core capabilities">
                <span>Artificial Intelligence</span>
                <span>Internet of Things</span>
                <span>Digital Fabrication</span>
              </div>
            </div>

            <div className="hero-visual reveal is-visible">
              <div className="scene-label scene-label-ai desktop-scene-label"><span /> Intelligence</div>
              <div className="scene-label scene-label-iot desktop-scene-label"><span /> Connectivity</div>
              <div className="scene-label scene-label-3d desktop-scene-label"><span /> Creation</div>
              <HeroScene />
            </div>
          </div>
        </section>

        <section id="services" className="section section-bordered">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <p className="section-kicker">Capabilities</p>
                <h2>From signal to system to physical product.</h2>
              </div>
              <p>We combine software intelligence, connected hardware, and rapid fabrication to solve complex operational problems.</p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article className="service-card reveal" style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties} key={service.title}>
                    <div className="service-card-top">
                      <div className="icon-box"><Icon /></div>
                      <span>{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <BookingLink>Discuss {service.title} <ArrowUpRightIcon /></BookingLink>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <p className="section-kicker">Selected work</p>
                <h2>Technology made useful.</h2>
              </div>
              <p>Focused products designed around measurable outcomes, operational clarity, and reliable deployment.</p>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <article className="project-card reveal" key={project.title}>
                  <div className={`project-visual project-visual-${project.visual}`} aria-hidden="true">
                    <div className="visual-grid" />
                    {project.visual === 'monitoring' && (
                      <div className="monitor-ui">
                        <div className="monitor-top"><span /><span /><span /></div>
                        <div className="monitor-stats"><i /><i /><i /></div>
                        <svg viewBox="0 0 360 120" role="presentation"><path d="M0 95 C38 90 46 72 76 80 S121 104 151 62 190 51 218 68 260 90 285 45 325 37 360 23" /></svg>
                      </div>
                    )}
                    {project.visual === 'vending' && (
                      <div className="vending-ui">
                        <div className="vending-machine"><div className="vending-screen" /><div className="vending-products">{Array.from({ length: 9 }).map((_, i) => <span key={i} />)}</div></div>
                        <div className="signal-rings"><span /><span /><span /></div>
                      </div>
                    )}
                    {project.visual === 'prototype' && (
                      <div className="prototype-ui">
                        <div className="proto-cube"><span className="face front" /><span className="face side" /><span className="face top" /></div>
                        <div className="proto-ring" />
                        <div className="proto-line proto-line-one" />
                        <div className="proto-line proto-line-two" />
                      </div>
                    )}
                    {project.visual === 'ledger' && (
                      <div className="ledger-ui">
                        <div className="ledger-card">
                          <div className="ledger-header"><i /><span /></div>
                          <div className="ledger-rows">
                            {Array.from({ length: 5 }).map((_, i) => <div className="ledger-row" key={i}><i /><i /><i /></div>)}
                          </div>
                          <div className="ledger-chart">
                            {[35, 60, 45, 80, 55, 95, 70].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-result"><span>Outcome</span><p>{project.result}</p></div>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        Visit {new URL(project.link).hostname} <ArrowUpRightIcon />
                      </a>
                    ) : (
                      <BookingLink>Discuss a similar project <ArrowUpRightIcon /></BookingLink>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section-dark">
          <div className="container">
            <div className="section-heading section-heading-dark reveal">
              <div>
                <p className="section-kicker">Why Indielab</p>
                <h2>Built by people who understand the whole system.</h2>
              </div>
              <p>We bridge the gap between a promising concept and a dependable product operating in the real world.</p>
            </div>

            <div className="advantages-grid">
              {advantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <article className="advantage-card reveal" style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties} key={advantage.title}>
                    <Icon />
                    <h3>{advantage.title}</h3>
                    <p>{advantage.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="section process-section">
          <div className="container process-layout">
            <div className="process-intro reveal">
              <p className="section-kicker">How we work</p>
              <h2>A clear path from ambiguity to impact.</h2>
              <p>Every engagement is structured to reduce technical risk early and keep progress visible from concept through deployment.</p>
              <BookingLink className="text-link">Discuss your project <ArrowUpRightIcon /></BookingLink>
            </div>

            <div className="timeline">
              {process.map((step, index) => (
                <article className="timeline-step reveal" style={{ '--reveal-delay': `${index * 65}ms` } as CSSProperties} key={step.title}>
                  <span className="timeline-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="metrics-section section-bordered">
          <div className="container metrics-grid">
            <Counter value={100} suffix="+" label="Connected Devices" />
            <Counter value={50} suffix="+" label="Projects Delivered" />
            <Counter value={10} suffix="+" label="Industries Served" />
            <Counter value={99} suffix="%" label="Client Satisfaction" />
          </div>
        </section>

        <section className="section final-cta-section">
          <div className="container">
            <div className="final-cta reveal">
              <div className="cta-grid" aria-hidden="true" />
              <div className="cta-orb cta-orb-one" aria-hidden="true" />
              <div className="cta-orb cta-orb-two" aria-hidden="true" />
              <div className="final-cta-content">
                <p className="section-kicker">Start a conversation</p>
                <h2>Let's Build Something Meaningful</h2>
                <p>From AI-powered software to connected devices and physical prototypes.</p>
                <BookingLink className="button button-light">Schedule a Consultation <ArrowUpRightIcon /></BookingLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo />
            <p>Intelligence, connectivity, and creation—engineered into products that work.</p>
          </div>
          <div className="footer-links">
            <div><p>Explore</p><a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#process">Process</a></div>
            <div><p>Contact</p><BookingLink>Book a call</BookingLink><a href="mailto:hello@indielab.id">hello@indielab.id</a><span>Indonesia</span></div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Indielab. All rights reserved.</span>
          <span>Built for the real world.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

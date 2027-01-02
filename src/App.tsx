import { lazy, Suspense, useEffect, useState } from 'react';
import BookingLink from './components/BookingLink';
import { ArrowRightIcon, ArrowUpRightIcon } from './components/Icons';
import ProjectVisual, { PrintImage, type Visual } from './components/ProjectVisual';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';

const ThreeScene = lazy(() => import('./components/ThreeScene'));

const services: Array<{ title: string; description: string; more?: { label: string; href: string } }> = [
  {
    title: 'AI Development',
    description: 'Build intelligent applications using machine learning, computer vision, and automation.',
  },
  {
    title: 'IoT Solutions',
    description: 'Connect devices, collect data, and monitor operations in real time.',
  },
  {
    title: '3D Printing & Prototyping',
    description: 'Rapidly transform concepts into functional physical products.',
    more: { label: 'See 3D printing examples', href: '/3d-printing/' },
  },
];

type Project = {
  category: string;
  title: string;
  description: string;
  result: string;
  visual: Visual;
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

const advantages = [
  { title: 'End-to-End Development', description: 'Hardware, software, cloud, and AI under one roof.' },
  { title: 'Rapid Execution', description: 'Move from concept to prototype quickly.' },
  { title: 'Real Deployment Experience', description: 'Solutions built for real-world environments.' },
  { title: 'Scalable Architecture', description: 'Designed for growth and long-term maintenance.' },
];

const metrics = [
  { value: '100+', label: 'Connected devices' },
  { value: '50+', label: 'Projects delivered' },
  { value: '10+', label: 'Industries served' },
  { value: '99%', label: 'Client satisfaction' },
];

const process = [
  { title: 'Discover', description: 'Understand business challenges and opportunities.' },
  { title: 'Design', description: 'Create technical architecture and solution plans.' },
  { title: 'Build', description: 'Develop hardware, software, and integrations.' },
  { title: 'Deploy', description: 'Launch and validate in production.' },
  { title: 'Improve', description: 'Optimize and scale continuously.' },
];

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
  // Sections don't exist yet when the browser first resolves the URL hash.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <SiteHeader home />

      <main id="main-content">
        <section className="hero section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Building Intelligent Products for the Real World</h1>
              <p className="hero-description">Indielab combines AI, IoT, and digital fabrication to transform ideas into connected products, automated systems, and rapid prototypes.</p>
              <div className="hero-actions">
                <BookingLink className="button button-primary">Book a call</BookingLink>
                <a className="button button-secondary" href="#projects">View our work</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="scene-label scene-label-ai">Intelligence</div>
              <div className="scene-label scene-label-iot">Connectivity</div>
              <div className="scene-label scene-label-3d">Creation</div>
              <HeroScene />
            </div>
          </div>
        </section>

        <section id="services" className="section section-bordered">
          <div className="container">
            <div className="section-heading">
              <h2>From signal to system to physical product.</h2>
              <p>We combine software intelligence, connected hardware, and rapid fabrication to solve complex operational problems.</p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className={`service-card ${service.more ? 'service-card-photo' : ''}`} key={service.title}>
                  {service.more && <PrintImage index={0} />}
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    {service.more ? (
                      <a className="text-link" href={service.more.href}>{service.more.label} <ArrowRightIcon /></a>
                    ) : (
                      <BookingLink className="text-link">Discuss {service.title}</BookingLink>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <div className="section-heading">
              <h2>Selected work</h2>
              <p>Focused products designed around measurable outcomes, operational clarity, and reliable deployment.</p>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <ProjectVisual visual={project.visual} />
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="project-category">{project.category}</p>
                    <p className="project-description">{project.description}</p>
                    <p className="project-result">{project.result}</p>
                    {project.link ? (
                      <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">
                        Visit {new URL(project.link).hostname} <ArrowUpRightIcon /><span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <BookingLink className="text-link">Discuss a similar project</BookingLink>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <div className="section-heading">
              <h2>A clear path from ambiguity to impact.</h2>
              <p>Every engagement is structured to reduce technical risk early and keep progress visible from concept through deployment.</p>
            </div>

            <ol className="timeline">
              {process.map((step, index) => (
                <li key={step.title}>
                  <span className="timeline-number" aria-hidden="true">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="section section-dark">
          <div className="container about-layout">
            <div className="about-intro">
              <h2>Built by people who understand the whole system.</h2>
              <p>We bridge the gap between a promising concept and a dependable product operating in the real world.</p>
            </div>

            <div className="advantages">
              {advantages.map((advantage) => (
                <div key={advantage.title}>
                  <h3>{advantage.title}</h3>
                  <p>{advantage.description}</p>
                </div>
              ))}
            </div>

            <dl className="metrics">
              {metrics.map(({ value, label }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section final-cta-section">
          <div className="container">
            <div className="final-cta">
              <h2>Let's Build Something Meaningful</h2>
              <p>From AI-powered software to connected devices and physical prototypes.</p>
              <BookingLink className="button button-light">Book a call</BookingLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter home />
    </div>
  );
}

export default App;

import { useEffect, useRef, useState } from 'react';
import BookingLink from './components/BookingLink';
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from './components/Icons';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import { prints, showingSamples, type Print } from './data/prints';
import { useReveal } from './lib/useReveal';

const specs = (print: Print) => [print.material, print.size].filter(Boolean).join(' · ');

function Lightbox({ index, onChange }: { index: number | null; onChange: (index: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const print = index === null ? undefined : prints[index];
  const open = print !== undefined;

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  const step = (by: number) => {
    if (index !== null) onChange((index + by + prints.length) % prints.length);
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={print?.title}
      onClose={(event) => {
        // The event fires late: ignore it if another photo has been opened since.
        if (!event.currentTarget.open) onChange(null);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onChange(null);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1);
        if (event.key === 'ArrowLeft') step(-1);
      }}
    >
      {print && (
        <>
          <img key={print.src} src={print.src} alt={showingSamples ? `${print.title}, sample render` : print.title} />
          <div className="lightbox-bar">
            <div aria-live="polite">
              <h2>{print.title}</h2>
              {showingSamples && <p>Sample render, not a finished print.</p>}
              {specs(print) && <p>{specs(print)}</p>}
              {print.description && <p>{print.description}</p>}
            </div>
            <div className="lightbox-actions">
              {prints.length > 1 && (
                <>
                  <button className="icon-button lightbox-prev" type="button" onClick={() => step(-1)} aria-label="Previous print"><ArrowRightIcon /></button>
                  <button className="icon-button" type="button" onClick={() => step(1)} aria-label="Next print"><ArrowRightIcon /></button>
                </>
              )}
              <button className="icon-button" type="button" onClick={() => onChange(null)} aria-label="Close"><CloseIcon /></button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

export default function PrintsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  useReveal();

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader current="prints" />

      <main id="main-content">
        <section className="prints-hero">
          <div className="container">
            <h1>{showingSamples ? '3D printing examples' : 'Made on our 3D printers'}</h1>
            <p className="hero-description">
              {showingSamples
                ? 'Computer renders of the kinds of parts 3D printing is good at. Photos of our own prints will replace them.'
                : 'Parts and prototypes we have printed. Select a photo to see it in full.'}
            </p>
          </div>
        </section>

        <section className="section prints-section" aria-label="Print gallery">
          <div className="container">
            <ul className="prints-grid">
              {prints.map((print, index) => (
                <li className="reveal" key={print.file}>
                  <button className="print-card" type="button" onClick={() => setSelected(index)} aria-haspopup="dialog">
                    <span className="print-photo"><img src={print.thumb} alt="" loading={index < 3 ? 'eager' : 'lazy'} decoding="async" />{showingSamples && <span className="print-tag">Sample render</span>}</span>
                    <span className="print-title">{print.title}</span>
                    {specs(print) && <span className="print-specs">{specs(print)}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section final-cta-section">
          <div className="container">
            <div className="final-cta reveal">
              <div className="cta-grid" aria-hidden="true" />
              <div className="final-cta-content">
                <h2>Have a part to print?</h2>
                <p>Bring a 3D file, a sketch, or just the problem it needs to solve.</p>
                <BookingLink className="button button-light">Discuss your print <ArrowUpRightIcon /></BookingLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <Lightbox index={selected} onChange={setSelected} />
    </div>
  );
}

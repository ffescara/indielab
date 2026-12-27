import BookingLink from './BookingLink';
import Logo from './Logo';

export default function SiteFooter({ home = false }: { home?: boolean }) {
  const base = home ? '' : '/';

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Logo home={home} />
          <p>Intelligence, connectivity, and creation—engineered into products that work.</p>
        </div>
        <div className="footer-links">
          <div><p>Explore</p><a href={`${base}#about`}>About</a><a href={`${base}#services`}>Services</a><a href={`${base}#projects`}>Projects</a><a href={`${base}#process`}>Process</a><a href="/3d-printing/">3D Prints</a><a href="/blog/">Blog</a></div>
          <div><p>Contact</p><BookingLink>Book a call</BookingLink><a href="mailto:hello@indielab.id">hello@indielab.id</a><span>Indonesia</span></div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Indielab. All rights reserved.</span>
        <span>Built for the real world.</span>
      </div>
    </footer>
  );
}

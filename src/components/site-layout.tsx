import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Velqis home">
      <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
        <path fill="currentColor" d="M2 5h7l7 16L23 5h7L19.5 27h-7z" />
      </svg>
      velqis<span className="text-primary">.</span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link className="nav-link" to="/services">
              Our expertise
            </Link>
            <Link className="nav-link" to="/projects">
              Our work
            </Link>
            <Link className="nav-link" to="/about">
              Why Velqis
            </Link>
            <Link className="nav-link" to="/about" hash="approach">
              How we work
            </Link>
            <Button asChild variant="business" className="h-10 px-5 text-xs">
              <Link to="/contact">
                Let’s talk <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            <Link to="/services" onClick={() => setMenuOpen(false)}>
              Our expertise
            </Link>
            <Link to="/projects" onClick={() => setMenuOpen(false)}>
              Our work
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              Why Velqis
            </Link>
            <Link to="/about" hash="approach" onClick={() => setMenuOpen(false)}>
              How we work
            </Link>
            <Button asChild variant="business">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Let’s talk <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        )}
      </header>
      {children}
      <footer className="footer">
        <div className="site-container">
          <div className="footer-main">
            <div>
              <Brand />
              <p className="mt-3 text-xs text-muted-foreground">
                Engineering ideas. Building what’s next.
              </p>
            </div>
            <nav className="flex flex-wrap gap-7 text-xs" aria-label="Footer navigation">
              <Link to="/services">Our expertise</Link>
              <Link to="/projects">Our work</Link>
              <Link to="/about">About us</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Velqis. All rights reserved.</span>
            <span>Built with curiosity. Driven by possibility.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export function ContactBand() {
  return (
    <section className="section cta-section">
      <div className="site-container section-top mb-0">
        <div>
          <div className="eyebrow">Let’s build something meaningful</div>
          <h2>
            Your next big idea.
            <br />
            Our next great collaboration.
          </h2>
        </div>
        <Button asChild variant="business" className="h-12 px-6 text-xs">
          <Link to="/contact">
            Tell us about your project <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="approach" className="section process-section">
      <div className="site-container">
        <div className="eyebrow">The way we work</div>
        <h2>
          A partner in your journey.
          <br />
          Not just a team on your project.
        </h2>
        <div className="process-grid">
          {[
            {
              title: "Discover together",
              text: "We ask the right questions, understand your vision, and map the path from where you are to where you want to be.",
            },
            {
              title: "Build with purpose",
              text: "Small, focused teams. Transparent communication. Thoughtful engineering that turns your priorities into real progress.",
            },
            {
              title: "Grow without limits",
              text: "We stay close as your product evolves, helping you improve, adapt, and take on your next challenge.",
            },
          ].map((step, i) => (
            <div className="process-step" key={step.title}>
              <span className="process-number">0{i + 1} /</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

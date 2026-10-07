import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Atom, Cloud, Container, Hexagon, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout, ContactBand, Process } from "@/components/site-layout";
import { pageHead, services } from "@/lib/site-content";
import heroImage from "@/assets/engineering-hero.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Product Engineering & Digital Solutions",
      "Bring your next big idea to life with Velqis. Websites and product engineering for small businesses in India and worldwide, plus cloud & DevOps, data & AI, and experience design.",
    ),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <main>
        <Link to="/services" hash="data-ai" className="announcement">
          <span className="announcement-tag">WHAT’S NEXT</span>
          <span>
            From AI possibilities to real-world impact. Explore our Generative AI expertise.
          </span>
          <ArrowRight size={14} />
        </Link>
        <section className="hero">
          <img
            src={heroImage}
            className="hero-photo"
            alt="Abstract technology network with glowing circuit lines"
            width={1920}
            height={1024}
            fetchPriority="high"
          />
          <div className="site-container hero-content reveal">
            <div className="eyebrow">Your vision. Our engineering.</div>
            <h1>
              Engineering ideas.
              <br />
              Building <span className="text-primary">what’s next.</span>
            </h1>
            <p className="hero-copy">
              Your product engineering & digital solutions partner.
              <br />
              We help startups, small businesses, and enterprises in India and worldwide turn bold
              ideas into exceptional digital experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="business" className="h-12 px-6 text-xs">
                <Link to="/contact">
                  Let’s build together <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="light" className="h-12 px-6 text-xs">
                <Link to="/services">
                  Explore our expertise <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-bottom">
              <span>Product-first thinking</span>
              <span>Engineering excellence</span>
              <span>Built for scale</span>
            </div>
          </div>
        </section>
        <section className="tech-band" aria-label="Technology expertise">
          <div className="site-container tech-inner">
            <p className="tech-label">
              Great ideas. Built with
              <br />
              great technology.
            </p>
            <span className="tech-logo">
              <Atom size={28} />
              React
            </span>
            <span className="tech-logo">
              <Cloud size={28} />
              aws
            </span>
            <span className="tech-logo">
              <Hexagon size={25} />
              node.js
            </span>
            <span className="tech-logo">
              <Container size={27} />
              Docker
            </span>
            <span className="tech-logo">
              <Sparkles size={24} />
              OpenAI
            </span>
          </div>
        </section>
        <section className="section">
          <div className="site-container">
            <div className="section-top">
              <div>
                <div className="eyebrow">What we do</div>
                <h2>
                  Big challenges.
                  <br />
                  Thoughtful solutions.
                </h2>
              </div>
              <p className="section-intro">
                From a first website for your shop to full-scale platforms, we bring the expertise,
                ownership, and curiosity to move your business forward.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <Link to="/services" hash={service.id} className="service-card" key={service.id}>
                  <service.icon className="service-icon" />
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <span className="card-link">
                    Explore service <ArrowUpRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <Process />
        <ContactBand />
      </main>
    </SiteLayout>
  );
}

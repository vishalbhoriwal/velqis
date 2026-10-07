import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout, ContactBand } from "@/components/site-layout";
import { pageHead, projects } from "@/lib/site-content";

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "Our Work",
      "Sample projects for small businesses in India and international clients — websites, online stores, bookings, and product builds.",
    ),
  component: Projects,
});

function Projects() {
  return (
    <SiteLayout>
      <main>
        <section className="page-banner">
          <div className="site-container">
            <div className="eyebrow">Our work</div>
            <h1 className="page-title">
              Work we’ve done.
              <br />
              For shops and scale-ups.
            </h1>
            <p className="section-intro mt-6">
              Sample projects for Indian small businesses and international clients. Real names on
              request — these examples show the shape of work we do.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="site-container">
            <div className="service-grid">
              {projects.map((project) => (
                <article className="service-card" key={project.id}>
                  <p className="text-xs font-semibold text-muted-foreground">
                    {project.location} · {project.clientType}
                  </p>
                  <h3 className="mt-2">{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="detail-list">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
                    {project.results.map((result) => (
                      <li key={result}>· {result}</li>
                    ))}
                  </ul>
                  <span className="card-link">
                    {project.category} <ArrowUpRight size={16} />
                  </span>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild variant="business" className="h-12 px-6 text-xs">
                <Link to="/contact">
                  Start your project <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="light" className="h-12 px-6 text-xs">
                <Link to="/services">Explore our expertise</Link>
              </Button>
            </div>
          </div>
        </section>
        <ContactBand />
      </main>
    </SiteLayout>
  );
}

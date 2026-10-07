import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, ContactBand, Process } from "@/components/site-layout";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Why Velqis",
      "Meet a product-minded engineering partner focused on ownership, clarity, and building thoughtfully. Discover how Velqis works.",
    ),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <main>
        <section className="page-banner">
          <div className="site-container">
            <div className="eyebrow">Why Velqis</div>
            <h1 className="page-title">
              Great technology starts
              <br />
              with a shared ambition.
            </h1>
          </div>
        </section>
        <section className="section">
          <div className="site-container">
            <div className="section-top">
              <h2>
                Engineers by craft.
                <br />
                Partners by mindset.
              </h2>
              <p className="section-intro">
                We believe the best products come from people who care about the problem as much as
                the solution. We bring a product mindset to every technical decision.
              </p>
            </div>
            <div className="process-grid">
              {[
                {
                  title: "Ownership, not handoffs",
                  text: "A collaborative approach that connects your business priorities to the daily decisions that shape your product.",
                },
                {
                  title: "Clarity at every step",
                  text: "Open conversations, clear milestones, and a shared view of progress keep everyone moving in the same direction.",
                },
                {
                  title: "Quality that lasts",
                  text: "Thoughtful architecture and considered experiences help your product stay useful as your needs change.",
                },
              ].map((item) => (
                <article className="process-step" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="text-muted-foreground">{item.text}</p>
                </article>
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

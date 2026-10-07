import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, ContactBand } from "@/components/site-layout";
import { services, pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Our Expertise",
      "Websites for small businesses and product engineering for growing companies — product engineering, cloud & DevOps, data & AI, and experience design.",
    ),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <main>
        <section className="page-banner">
          <div className="site-container">
            <div className="eyebrow">Our expertise</div>
            <h1 className="page-title">
              The right expertise.
              <br />
              For your next chapter.
            </h1>
            <p className="section-intro mt-6">
              Connected capabilities for small businesses and larger teams — built around your
              product and your priorities.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="site-container">
            {services.map((service) => (
              <article className="detail-row" id={service.id} key={service.id}>
                <div>
                  <service.icon className="service-icon" />
                  <h2>{service.title}</h2>
                </div>
                <div>
                  <p>{service.detail}</p>
                  <div className="detail-list">
                    {service.capabilities.map((capability) => (
                      <span key={capability}>{capability}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <ContactBand />
      </main>
    </SiteLayout>
  );
}

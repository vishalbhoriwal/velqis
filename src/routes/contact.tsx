import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site-layout";
import {
  pageHead,
  services,
  businessSizes,
  clientCountries,
  budgetRanges,
  timelines,
} from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Let’s Talk",
      "Tell us about your small business or company in India or worldwide. Prepare a project brief for a website, online store, or product engineering.",
    ),
  component: Contact,
});

function Contact() {
  const [prepared, setPrepared] = useState(false);
  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `PROJECT BRIEF\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nBusiness / organization: ${data.get("company") || "Not specified"}\nCountry: ${data.get("country")}\nBusiness size: ${data.get("businessSize")}\nPhone / WhatsApp: ${data.get("phone") || "Not specified"}\nArea of interest: ${data.get("service")}\nBudget: ${data.get("budget") || "Not sure yet"}\nTimeline: ${data.get("timeline") || "Flexible / exploring"}\n\nProject details:\n${data.get("message")}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "project-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setPrepared(true);
  }
  return (
    <SiteLayout>
      <main>
        <section className="page-banner">
          <div className="site-container">
            <div className="eyebrow">Let’s talk</div>
            <h1 className="page-title">
              Big ideas begin
              <br />
              with a conversation.
            </h1>
          </div>
        </section>
        <section className="section">
          <div className="site-container contact-layout">
            <div>
              <h2 className="mt-0">
                What are you
                <br />
                working on?
              </h2>
              <p className="section-intro mt-5">
                Running a shop, clinic, restaurant, agency, or services firm in India — or serving
                customers internationally? Tell us what you need: a website, online orders, or a
                custom product.
              </p>
              <div className="mt-10 border-t border-border pt-6">
                <p className="text-xs leading-7 text-muted-foreground">
                  Project inquiries will open when the business contact details are added. In the
                  meantime, you can prepare and download your project brief below. Nothing is sent
                  or stored.
                </p>
              </div>
            </div>
            <form
              className="contact-form"
              onSubmit={prepareBrief}
              onChange={() => setPrepared(false)}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="field-label">Your name *</span>
                  <input
                    className="field"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Full name"
                    maxLength={150}
                  />
                </label>
                <label>
                  <span className="field-label">Email *</span>
                  <input
                    className="field"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@business.com"
                    maxLength={254}
                  />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="field-label">Business / organization</span>
                  <input
                    className="field"
                    name="company"
                    autoComplete="organization"
                    placeholder="Your shop, firm, or company"
                    maxLength={200}
                  />
                </label>
                <label>
                  <span className="field-label">Phone / WhatsApp</span>
                  <input
                    className="field"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 …"
                    maxLength={30}
                  />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="field-label">Country *</span>
                  <select className="field" name="country" required defaultValue="">
                    <option value="" disabled>
                      Select country
                    </option>
                    {clientCountries.map((country) => (
                      <option key={country}>{country}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="field-label">Business size *</span>
                  <select className="field" name="businessSize" required defaultValue="">
                    <option value="" disabled>
                      Select size
                    </option>
                    {businessSizes.map((size) => (
                      <option key={size}>{size}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                <span className="field-label">What can we help with? *</span>
                <select className="field" name="service" required defaultValue="">
                  <option value="" disabled>
                    Select an area of interest
                  </option>
                  {services.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                  <option>Business website / online presence</option>
                  <option>Something else</option>
                </select>
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="field-label">Budget</span>
                  <select className="field" name="budget" defaultValue="Not sure yet">
                    {budgetRanges.map((range) => (
                      <option key={range}>{range}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="field-label">Timeline</span>
                  <select className="field" name="timeline" defaultValue="Flexible / exploring">
                    {timelines.map((timeline) => (
                      <option key={timeline}>{timeline}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                <span className="field-label">Tell us about your project *</span>
                <textarea
                  className="field"
                  name="message"
                  rows={5}
                  required
                  placeholder="What does your business do? What do customers ask for — website, online orders, payments, bookings…"
                  maxLength={10000}
                />
              </label>
              <Button variant="business" type="submit" className="h-12 justify-self-start px-6">
                Download project brief <Download />
              </Button>
              {prepared && (
                <p role="status" className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="text-primary" size={18} />
                  Your brief is ready. No inquiry has been sent.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}

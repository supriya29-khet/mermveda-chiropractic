import { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  bodyRegions,
  steps,
  technologies,
} from "@/app/data/processData";

export function ProcessSection() {
  const [activeRegionId, setActiveRegionId] = useState(bodyRegions[0].id);
  const activeRegion = bodyRegions.find(r => r.id === activeRegionId);

  return (
    <>
      <Helmet>
        <title>Our Healing Process | Mermveda Healthcare</title>
        <meta
          name="description"
          content="Learn about our structured, evidence-based physiotherapy and chiropractic healing process focused on diagnosis, correction, and long-term recovery."
        />
        <meta
          name="keywords"
          content="treatment process, healing process, chiropractic approach, physiotherapy method"
        />
        <link rel="canonical" href="https://www.mermveda.com/process" />
        <meta property="og:title" content="Our Healing Process | Mermveda Healthcare" />
        <meta property="og:description" content="Evidence-based approach to physiotherapy and chiropractic care." />
        <meta property="og:url" content="https://www.mermveda.com/process" />
        <meta property="og:type" content="website" />
      </Helmet>

      <section className="mt-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= TITLE ================= */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our Healing Process
          </h2>
          <p className="mt-3 text-foreground/70 max-w-2xl mx-auto">
            A structured, evidence-based chiropractic approach focused on
            diagnosis, correction, and long-term recovery.
          </p>
        </div>

        {/* ================= BODY REGIONS ================= */}
        <div className="grid lg:grid-cols-2 gap-10 mb-24">

          {/* LEFT: REGION SELECTOR */}
          <div className="grid grid-cols-2 gap-6">
            {bodyRegions.map(region => (
              <button
                key={region.id}
                onClick={() => setActiveRegionId(region.id)}
                className={`relative rounded-2xl border p-6 text-left transition-all duration-300
                  ${
                    activeRegionId === region.id
                      ? "bg-muted border-secondary shadow-xl -translate-y-1"
                      : "bg-card border-border hover:shadow-lg"
                  }`}
              >
                {activeRegionId === region.id && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-secondary rounded-l-2xl" />
                )}
                <h4 className="text-lg font-semibold">{region.name}</h4>
              </button>
            ))}
          </div>

          {/* RIGHT: REGION DETAILS */}
          <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-4">
              {activeRegion.name}
            </h3>

            <div className="mb-6">
              <p className="text-sm text-foreground/70 leading-relaxed">
                <strong className="text-foreground">Problem: </strong>
                {activeRegion.problem}
              </p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-foreground/70 leading-relaxed">
                <strong className="text-foreground">Our Approach: </strong>
                {activeRegion.approach}
              </p>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="text-xs uppercase tracking-wide text-foreground/50 mb-3">
                Expected Benefits
              </h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                {activeRegion.benefits.map(b => (
                  <li key={b} className="flex gap-2">
                    <span className="text-secondary">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ================= PROCESS STEPS ================= */}
        <div className="mb-24">
          <div className="mb-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold">
              Step-by-Step Recovery Framework
            </h3>
            <p className="mt-3 text-foreground/70 max-w-2xl mx-auto">
              Each phase builds on the previous one to ensure precise correction
              and lasting results.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map(step => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group bg-card rounded-2xl border border-border
                             p-6 shadow-sm hover:shadow-xl transition-all duration-300
                             hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-secondary">
                      {step.number}
                    </span>
                    <Icon className="w-6 h-6 text-secondary" />
                  </div>

                  <h4 className="text-lg font-semibold mb-2">
                    {step.title}
                  </h4>

                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= TECHNOLOGY ================= */}
        <div>
          <div className="mb-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold">
              Technology & Techniques
            </h3>
            <p className="mt-3 text-foreground/70 max-w-2xl mx-auto">
              Modern equipment and clinically proven techniques that enhance
              safety, precision, and outcomes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {technologies.map(tech => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="bg-card rounded-2xl border border-border
                             p-6 shadow-sm hover:shadow-xl transition-all duration-300
                             hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-6 h-6 text-secondary" />
                    <h4 className="text-lg font-semibold">
                      {tech.name}
                    </h4>
                  </div>

                  <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                    {tech.description}
                  </p>

                  <ul className="space-y-2 text-sm text-foreground/70">
                    {tech.features.map(f => (
                      <li key={f} className="flex gap-2">
                        <span className="text-secondary">•</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

      </div>
      </section>
    </>
  );
}

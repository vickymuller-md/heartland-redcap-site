import Link from "next/link";

const citations = [
  {
    label: "Research article",
    title: "How the rural implementation framework was developed",
    venue: "Cureus · 2026",
    href: "https://doi.org/10.7759/cureus.104817",
    note: "The publication describes the framework. Evaluation of this software and local readiness are separate questions.",
  },
  {
    label: "Site resources",
    title: "Compare the shift exercise with the FHIR questionnaire",
    venue: "FHIR R4 · IG v0.3.0",
    href: "https://fhir.heartlandprotocol.org/#coverage",
    note: "Five questionnaire items provide context. A partner must still accept each task for a defined interval.",
  },
  {
    label: "Risk bands",
    title: "Examine the ten weighted inputs",
    venue: "Proposed score · 0–18 points",
    href: "https://app.heartlandprotocol.org/risk-calculator",
    note: "Low 0–4, moderate 5–8 and high 9–18. This heuristic has no validated outcome probability.",
  },
];

export function Foundation() {
  return (
    <section className="bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="flex flex-col items-start gap-3">
          <p className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] text-cool/75">
            Source materials
          </p>
          <h2 className="max-w-2xl text-[clamp(2rem,3.4vw,2.8rem)] font-editorial font-semibold leading-[1.08] tracking-[-0.02em] text-cool">
            What each source{" "}
            <span className="font-display italic font-normal text-signal-deep">
              can establish
            </span>
          </h2>
          <p className="mt-3 max-w-2xl font-editorial text-[16px] leading-[1.65] text-cool/70">
            Review the care framework, site resources and individual risk inputs
            separately. A facility designation or geographic code cannot establish
            who will return a call or accept a consultation.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {citations.map((c) => (
            <li
              key={c.label}
              className="flex flex-col gap-3 rounded-xl border border-grid bg-panel p-6 transition-colors hover:border-alert"
            >
              <span className="font-mono-editorial text-[10.5px] uppercase tracking-[0.22em] text-signal-deep">
                {c.label}
              </span>
              <p className="font-editorial text-[15.5px] leading-[1.5] text-cool">
                {c.title}
              </p>
              <p className="font-editorial text-[12.5px] text-cool/75">
                {c.venue}
              </p>
              <p className="font-editorial text-[13.5px] leading-[1.55] text-cool/70">
                {c.note}
              </p>
              <Link
                href={c.href}
                aria-label={`Open source for ${c.label}`}
                className="mt-auto inline-flex items-center gap-1.5 font-editorial text-[13px] text-cool transition-colors hover:text-signal-deep"
              >
                Open source
                <span aria-hidden>↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

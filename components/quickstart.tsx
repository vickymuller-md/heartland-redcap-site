import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Resolve field definitions",
    body: "The ESSI social support field has bounds of 8–40 and a note referring to 7–35. The combination-product target field also needs a review of dose units, components and frequency. Preserve the original labels and document decisions.",
  },
  {
    n: "02",
    title: "Identify the exact files",
    body: "Record file checksums, instance version and administrator-approved import path. The archived XML predates a converter fix. An XML document and an instrument ZIP have different purposes.",
  },
  {
    n: "03",
    title: "Test only with separate authorization",
    body: "Use synthetic data in an isolated nonproduction project. Inspect all fields, precision, bounds, missing values, calculations, branching and repeating visits. Keep the import report and stop on discrepancies.",
  },
];

export function Quickstart() {
  return (
    <section id="quickstart" className="relative bg-terminal-deep">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] text-cool/75">
              Import review
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.8rem)] font-editorial font-semibold leading-[1.08] tracking-[-0.02em] text-cool">
              Before any{" "}
              <span className="font-display italic font-normal text-signal-deep">
                test upload
              </span>
            </h2>
            <p className="mt-5 max-w-md font-editorial text-[16px] leading-[1.65] text-cool/70">
              Local tests check CSV conversion. Compatibility with a given REDCap
              installation still needs an authorized import and export rehearsal.
            </p>
            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link
                href="https://github.com/vickymuller-md/heartland-redcap-template/blob/main/docs/import_guide.md"
                className="inline-flex items-center gap-2 rounded-full border border-grid bg-panel px-5 py-3 font-editorial text-[14px] text-cool transition-colors hover:border-alert hover:text-signal-deep"
              >
                Review test procedure
                <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>

          <div className="min-w-0 md:col-span-7">
            <ol className="space-y-4">
              {steps.map((step) => (
                <li
                  key={step.n}
                  className="flex gap-5 rounded-xl border border-grid bg-panel px-6 py-5"
                >
                  <span className="font-display text-[32px] leading-none text-signal-deep">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="font-editorial text-[16px] font-medium text-cool">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 font-editorial text-[14.5px] leading-[1.55] text-cool/70">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-xl border border-grid bg-cool text-terminal">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] text-terminal/70">
                  Inspect a local checkout
                </span>
                <span className="font-mono-editorial text-[10.5px] uppercase tracking-widest text-terminal/50">
                  bash
                </span>
              </div>
              <pre className="overflow-x-auto px-5 py-4 font-mono-editorial text-[12.5px] leading-[1.7] text-terminal/90">
                <code>{`# Synthetic checks in the template repository
python3 -B -m unittest discover -s tests -v`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

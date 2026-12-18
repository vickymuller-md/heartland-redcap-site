const forms = [
  {
    n: "01",
    name: "Enrollment",
    summary:
      "Facility information, consent, demographics, geographic context (state, county FIPS, USDA RUCA rurality).",
  },
  {
    n: "02",
    name: "Baseline",
    summary:
      "Ten proposed weighted criteria. Inspect the 0–18 calculation and risk bands separately from site resources. Incomplete inputs require review.",
  },
  {
    n: "03",
    name: "GDMT Status",
    summary:
      "Drug selections, dose fields, start dates and historical initiation labels. A facility profile cannot determine treatment.",
  },
  {
    n: "04",
    name: "Monthly follow-up",
    summary:
      "Repeating instrument, months 1-12. Vitals, optional labs, GDMT titrations, red flags, hospitalizations, KCCQ-12.",
  },
  {
    n: "05",
    name: "12-month outcomes",
    summary:
      "Vital status, hospitalizations, emergency visits, days alive out of hospital and a legacy medication class count.",
  },
];

export function FormsOverview() {
  return (
    <section id="forms" className="relative bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] text-cool/75">
              What&apos;s inside
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.8rem)] font-editorial font-semibold leading-[1.08] tracking-[-0.02em] text-cool">
              Five forms,{" "}
              <span className="font-display italic font-normal text-signal-deep">
                75 research fields.
              </span>
            </h2>
            <p className="mt-5 max-w-md font-editorial text-[16px] leading-[1.65] text-cool/70">
              The historical dictionary references the v3.3 framework. Research
              records cannot verify operational coverage. The sample includes
              20 synthetic identifiers and a partial set of follow-up records.
            </p>
          </div>

          <div className="md:col-span-8">
            <ul className="divide-y divide-grid border-y border-grid">
              {forms.map((f) => (
                <li
                  key={f.name}
                  className="group grid grid-cols-12 items-start gap-4 py-6 transition-colors hover:bg-panel-hi/40"
                >
                  <span className="col-span-2 font-mono-editorial text-[12.5px] text-cool/75 md:col-span-1">
                    {f.n}
                  </span>
                  <div className="col-span-10 md:col-span-11">
                    <h3 className="font-editorial text-[18px] font-medium text-cool">
                      {f.name}
                    </h3>
                    <p className="mt-1.5 max-w-2xl font-editorial text-[15px] leading-[1.6] text-cool/70">
                      {f.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

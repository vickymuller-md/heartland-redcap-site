import Link from "next/link";

const decisions = [
  ["Pause", "Stop the affected activity for unsafe escalation or missing authorized coverage. Identify the owner, correct the gap and repeat the exercise."],
  ["Adapt", "Review protected hours by role, missing observations and unresolved feedback. Three returns out of three cannot satisfy a hypothetical minimum of five referrals."],
  ["Consider continuing", "Require agreed targets over two consecutive complete periods, documented handoffs and review by local teams and participants. Any extension up to 12 months total needs authorization."],
];

export function ValidationStudy() {
  return (
    <section id="validation" className="bg-terminal-deep">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-signal-deep">Study design · Proposal only</p>
          <h2 className="mt-4 text-[clamp(2rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-tight">
            What could a <span className="font-display font-normal italic text-signal-deep">day-90 review</span> show?
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-cool/80">
            A future feasibility study could combine workflow counts and interviews
            at one or two rural sites with a regional partner. Define the minimum
            observations, deadlines, oversight and escalation rules before activation.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-cool/80">
            The separate 12-month research concept would study outcomes.
            Predictive validation needs a defined population, endpoint, time
            horizon, event count and analysis plan. Neither study has run here.
          </p>
          <Link
            href="https://github.com/vickymuller-md/heartland-redcap-template/blob/main/docs/validation_study_protocol.md"
            className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
          >
            Inspect the historical study concept
          </Link>
        </div>
        <dl className="divide-y divide-grid rounded-xl border border-grid bg-panel px-6">
          {decisions.map(([name, detail]) => (
            <div key={name} className="py-6">
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-cool/80">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

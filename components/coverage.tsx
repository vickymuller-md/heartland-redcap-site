const steps = [
  ["09:00", "Sent", "The reviewer is away. The local team retains the request and checks the fallback route."],
  ["09:15", "No answer", "The coordinator records a call attempt. Contact stays open."],
  ["09:40", "Advice accepted", "The hub accepts one consultation. The clinic still owns follow-up and communication."],
  ["10:05", "Paper return", "The clinic acknowledges the plan during an outage and names the next owner."],
  ["10:30", "Records restored", "Reconcile the paper log. Verify contact separately and pause work without coverage."],
];

export function Coverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-heading" className="border-y border-grid bg-terminal-deep">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 md:grid-cols-2 md:gap-14 md:py-24">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-signal-deep">
            Toolkit v3.5.0-rc.1 · Synthetic handoff exercise
          </p>
          <h2 id="coverage-heading" className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-tight">
            Who covers the <span className="font-display font-normal italic text-signal-deep">next step?</span>
          </h2>
          <p className="mt-5 leading-relaxed text-cool/80">
            Use two independent reviewers for one fictional shift. Check each function
            against the evidence before comparing your answers with the eight rows in
            the example. Repeat for another shift or an absent colleague.
          </p>
          <dl className="mt-6 divide-y divide-grid border-y border-grid">
            {[
              ["L", "Local", "Demonstrated on this shift"],
              ["P", "Partner", "Accepted this task for this interval"],
              ["G", "Gap", "Known shortfall with a named owner"],
              ["U", "Unverified", "Missing evidence or blank response"],
            ].map(([state, name, detail]) => (
              <div key={state} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3">
                <dt className="min-w-36 text-sm font-semibold">
                  <span className="mr-3 inline-block w-5 text-center text-signal-deep">{state}</span>{name}
                </dt>
                <dd className="text-sm text-cool/80">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap gap-5">
            <a href="/site-coverage-example.csv" download className="rounded-full bg-cool px-5 py-3 text-sm font-medium text-terminal hover:bg-signal-deep">
              Download example CSV
            </a>
            <a href="https://heartlandprotocol.org/implementation#resources" className="self-center text-sm font-medium underline underline-offset-4">
              Get blank worksheets
            </a>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-cool/80">
            Keep this discussion sheet outside REDCap. It has no patient key and adds
            no sixth form. The published toolkit v3.4.1 remains separate.
          </p>
        </div>
        <div className="rounded-2xl border border-grid bg-panel p-6 md:p-8">
          <h3 className="text-xl font-semibold tracking-tight">A missed handoff at SIM-A</h3>
          <p className="mt-2 text-sm leading-relaxed text-cool/75">
            Synthetic exercise SYN-01 · 08:00–16:00 UTC. Example event times set no clinical deadlines.
          </p>
          <ol className="mt-7">
            {steps.map(([time, event, details]) => (
              <li key={time} className="relative ml-1 border-l border-grid pl-5 pb-6 last:border-transparent">
                <span className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-signal" aria-hidden />
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <time className="text-sm font-medium tabular-nums text-signal-deep">{time}</time>
                  <h4 className="font-semibold">{event}</h4>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-cool/80">{details}</p>
              </li>
            ))}
          </ol>
          <a className="text-sm font-medium underline underline-offset-4" href="https://app.heartlandprotocol.org/guide#implementation-readiness">
            Rehearse the handoff in the companion
          </a>
        </div>
      </div>
    </section>
  );
}

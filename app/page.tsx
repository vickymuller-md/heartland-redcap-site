import { Masthead, Colophon } from "@heartland/ui";
import { Hero } from "@/components/hero";
import { Coverage } from "@/components/coverage";
import { Metrics } from "@/components/metrics";
import { FormsOverview } from "@/components/forms-overview";
import { Quickstart } from "@/components/quickstart";
import { Foundation } from "@/components/foundation";
import { ValidationStudy } from "@/components/validation-study";
import { Citation } from "@/components/citation";

export default function Home() {
  return (
    <>
      <Masthead
        currentSite="redcap"
        navItems={[
          { label: "Forms", href: "#forms" },
          { label: "Handoff", href: "#coverage" },
          { label: "Study design", href: "#validation" },
        ]}
        cta={{ label: "Review", href: "#quickstart" }}
      />
      <main className="flex-1">
        <Hero />
        <Metrics />
        <Coverage />
        <FormsOverview />
        <Quickstart />
        <Foundation />
        <ValidationStudy />
        <Citation />
      </main>
      <Colophon
        currentSite="redcap"
        description="An educational implementation-support resource for synthetic research exercises. The REDCap instrument and the separate shift worksheet require review before any institutional use."
        extraBlocks={[
          {
            title: "Instrument",
            links: [
              {
                label: "Template v1.0.2 citation",
                href: "https://github.com/vickymuller-md/heartland-redcap-template/blob/main/CITATION.cff",
                external: true,
              },
              {
                label: "Instrument repository",
                href: "https://github.com/vickymuller-md/heartland-redcap-template",
                external: true,
              },
              {
                label: "Instrument source archive",
                href: "https://archive.softwareheritage.org/swh:1:snp:f3ff79845487b0c6ff853b772f14364f74849687/",
                external: true,
              },
              {
                label: "Site source archive",
                href: "https://archive.softwareheritage.org/swh:1:snp:2f218f728490dd924494bbac5eac44e3284d093a/",
                external: true,
              },
            ],
          },
        ]}
      />
    </>
  );
}

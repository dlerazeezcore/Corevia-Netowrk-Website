// Bnari Kodo. Layout: the shared case study (src/site/case/CaseStudy.jsx).
import { CaseStudy, Em } from "../../case/CaseStudy";
import { BnariShowcase } from "./BnariPanel";

const RESULTS = [
  ["1 platform", "Website and internal system from one team"],
  ["RTL + EN", "Kurdish-first, fully bilingual"],
  ["End to end", "Properties, contracts, payments and reports"],
];

export function BnariKodo({ client }) {
  return (
    <CaseStudy
      client={client}
      headline="We built the system, not just the site."
      lead={
        <>
          For a real-estate company in Erbil we delivered both halves: a premium
          bilingual website for its clients <Em>and</Em> the internal platform
          its team works in every day, on desktop and on the phone.
        </>
      }
      panel={<BnariShowcase />}
      results={RESULTS}
    />
  );
}

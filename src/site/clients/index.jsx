// Which component draws each client's case study. The list, order, numbers and facts come from
// src/data/clients.json (generated from the Corevia core registry); this file only maps an id to its code.
// A client shown in the registry without an entry here fails the build check (scripts/check-clients.mjs).
import { shownClients } from "../../data/clients";
import { useReveal } from "../motion";
import { BnariKodo } from "./bnari-kodo";
import { Laveen } from "./laveen";
import { PeakTravel } from "./peak-travel";

const CASE_COMPONENTS = {
  laveen: Laveen,
  "peak-travel": PeakTravel,
  "bnari-kodo": BnariKodo,
};

/** One client's case study as its own page, with the way back and the next case. */
export function CasePage({ client }) {
  useReveal();
  const all = shownClients();
  const next = all[(all.indexOf(client) + 1) % all.length];
  const Case = CASE_COMPONENTS[client.id];
  return (
    <main className="case">
      <div className="wrap">
        <a className="more more-back" href="#work">
          All work
        </a>
      </div>
      <Case client={client} />
      <div className="wrap case-next">
        <a className="more" href={`#${next.anchor}`}>
          Next: {next.name}
        </a>
        <a className="btn" href="#contact">
          Start a project
        </a>
      </div>
    </main>
  );
}

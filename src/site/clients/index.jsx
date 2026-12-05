// Which component draws each client's case study. The list, order, numbers and facts come from
// src/data/clients.json (generated from the Corevia core registry); this file only maps an id to its code.
// A client shown in the registry without an entry here fails the build check (scripts/check-clients.mjs).
import { shownClients } from "../../data/clients";
import { BnariKodo } from "./bnari-kodo";
import { Laveen } from "./laveen";
import { PeakTravel } from "./peak-travel";

export const CASE_COMPONENTS = {
  laveen: Laveen,
  "peak-travel": PeakTravel,
  "bnari-kodo": BnariKodo,
};

export function ClientCases() {
  return shownClients().map((client) => {
    const Case = CASE_COMPONENTS[client.id];
    if (!Case)
      throw new Error(
        `No case study component for client "${client.id}" (src/site/clients/index.jsx)`,
      );
    return <Case key={client.id} client={client} />;
  });
}

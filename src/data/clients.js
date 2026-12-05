// The website's view of Corevia's clients.
//
// clients.json is generated from the Corevia core (clients/registry.json, tools/build.py) and is never
// edited by hand: to add a client, change its order, its tag, its "Runs on" / "We set up" lines, or hide it,
// change the registry and rebuild. Everything on the site that lists clients reads from here:
// the case studies and their numbers, the "Trusted by" strip, the nav and the footer's client sites.
import data from "./clients.json";

export const CLIENTS = data.clients;

/** Clients whose case study is on the page, in registry order. */
export const shownClients = () => CLIENTS.filter((c) => c.show);

/** "01", "02"… by position among the shown clients. */
export const caseNumber = (id) =>
  String(shownClients().findIndex((c) => c.id === id) + 1).padStart(2, "0");

export const clientById = (id) => {
  const c = CLIENTS.find((x) => x.id === id);
  if (!c) throw new Error(`Client "${id}" is not in src/data/clients.json`);
  return c;
};

/** The names in the "Trusted by" strip: each client, followed by its products that are listed too. */
export const trustedByNames = () =>
  CLIENTS.filter((c) => c.trustedBy).flatMap((c) => [
    c.name,
    ...c.products.filter((p) => p.trustedBy).map((p) => p.name),
  ]);

/** Footer "Client sites": [label, url] pairs, in registry order. */
export const clientSites = () =>
  shownClients().flatMap((c) => c.sites.map((s) => [s.label, s.url]));

/** Nav entries for clients flagged nav: true. */
export const navClients = () =>
  shownClients()
    .filter((c) => c.nav)
    .map((c) => ({ name: c.name, href: `#${c.anchor}` }));

/** The facts block beside every case study (the Laveen layout). */
export const metaRows = (c) => [
  ["Client", c.name],
  ["Sector", c.sector],
  ["Runs on", c.runsOn.join(" · ")],
  ["We set up", c.weSetUp.join(" · ")],
];

// Fails the build when the client data and the case-study code disagree.
// src/data/clients.json comes from the Corevia core registry (clients/registry.json, tools/build.py).
import { readFileSync, existsSync } from "node:fs";

const data = JSON.parse(readFileSync("src/data/clients.json", "utf8"));
const index = readFileSync("src/site/clients/index.jsx", "utf8");
const problems = [];
const anchors = new Set();
for (const c of data.clients) {
  if (anchors.has(c.anchor)) problems.push(`two clients use the anchor #${c.anchor}`);
  anchors.add(c.anchor);
  if (!c.show) continue;
  if (!new RegExp(`["']?${c.id}["']?\\s*:`).test(index)) problems.push(`${c.id} is shown but has no entry in src/site/clients/index.jsx`);
  if (!existsSync(`src/site/clients/${c.id}/index.jsx`)) problems.push(`${c.id} is shown but src/site/clients/${c.id}/index.jsx is missing`);
  for (const k of ["tag", "sector"]) if (!c[k]) problems.push(`${c.id}: "${k}" is empty`);
  if (!c.runsOn.length || !c.weSetUp.length) problems.push(`${c.id}: "runsOn" or "weSetUp" is empty`);
}
if (problems.length) {
  console.error("Client data check failed:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`Client data OK: ${data.clients.filter((c) => c.show).length} case studies, ${data.clients.length} clients`);

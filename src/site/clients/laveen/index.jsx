// Laveen: the reference case. Every other client case follows this layout (src/site/case/CaseStudy.jsx).
import { CaseStudy, Em } from "../../case/CaseStudy";
import { LaveenCards, LaveenPanel } from "./LaveenCase";

const RESULTS = [
  ["3 ways in", "Web, mobile and AI assistants — one system behind all three"],
  ["0 re-typing", "Every sale reaches the books on its own"],
  ["Confirm-first", "An assistant never spends money without an explicit yes"],
];

export function Laveen({ client }) {
  return (
    <CaseStudy
      client={client}
      headline="A reservation platform that books, bills itself, and answers to AI."
      lead={
        <>
          Laveen sells flights to travel agencies. We set up the reservation
          system behind it with its advanced features switched on and tuned, on
          desktop and on mobile. Then we wired it straight into accounting{" "}
          <Em>so no sale is ever typed twice</Em>, opened it to Claude and
          ChatGPT through MCP, and put the HR and organisational software around
          it.
        </>
      }
      panel={<LaveenPanel />}
      cards={<LaveenCards />}
      results={RESULTS}
    />
  );
}

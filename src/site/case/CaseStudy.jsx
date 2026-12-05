// One layout for every client case study, taken from the Laveen case:
//   1. intro: number, name and tag, headline, lead, optional actions, and the facts block (from the registry)
//   2. panel: the client's own showcase (screens, live embeds, brand)
//   3. cards: optional numbered capability cards
//   4. results: optional row of short results
// A new client adds a folder under src/site/clients/<id>/ that renders <CaseStudy>, and an entry in
// src/site/clients/index.js. Its name, number, tag and facts come from src/data/clients.json.
import { caseNumber, metaRows } from "../../data/clients";
import { container, headingFont } from "../layout";
import { CaseHead } from "./CaseHead";

export function CaseStudy({
  client,
  headline,
  lead,
  actions,
  panel,
  cards,
  results,
  tinted = false,
  children,
}) {
  return (
    <section
      id={client.anchor}
      style={{
        padding: "var(--space-20) 0",
        ...(tinted && {
          background: "var(--bg-section)",
          borderBlock: "1px solid rgba(58,58,58,0.4)",
        }),
      }}
    >
      <div style={container}>
        <div data-reveal className="cv-reveal lv-intro">
          <div>
            <CaseHead
              n={caseNumber(client.id)}
              name={client.name}
              tag={client.tag}
            />
            <h3
              style={{
                ...headingFont,
                fontWeight: 700,
                fontSize: "clamp(1.9rem,3.3vw,2.75rem)",
                color: "#fff",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                margin: "0 0 22px",
              }}
            >
              {headline}
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: 17.5,
                lineHeight: 1.65,
                margin: 0,
                maxWidth: 640,
              }}
            >
              {lead}
            </p>
            {actions && <div className="cs-actions">{actions}</div>}
          </div>
          <dl className="lv-meta">
            {metaRows(client).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        {panel}
        {cards}
        {children}
        {results && <CaseResults items={results} />}
      </div>
    </section>
  );
}

export function CaseResults({ items }) {
  return (
    <div className="cv-result-row cv-reveal" data-reveal>
      {items.map(([big, small]) => (
        <div
          key={big}
          style={{ borderTop: "1px solid rgba(58,58,58,0.5)", paddingTop: 18 }}
        >
          <div
            style={{
              ...headingFont,
              fontWeight: 700,
              fontSize: 24,
              color: "var(--accent)",
              marginBottom: 6,
            }}
          >
            {big}
          </div>
          <div
            style={{
              color: "var(--text-muted)",
              fontSize: 15,
              lineHeight: 1.5,
            }}
          >
            {small}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Small emphasis inside a lead paragraph, as on the Laveen case. */
export const Em = ({ children }) => (
  <em style={{ color: "var(--text-secondary)", fontStyle: "normal" }}>
    {children}
  </em>
);

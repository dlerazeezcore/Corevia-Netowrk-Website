// The three client panels on the home page. Which clients, and in what order, comes from the registry
// (src/data/clients.json); each panel opens that client's full case study at #<anchor>.
import { shownClients } from "../../data/clients";
import { asset } from "../layout";

const Screen = ({ src, alt }) => (
  <img className="wk-screen" src={asset(src)} alt={alt} loading="lazy" />
);
const Phone = ({ src, alt }) => (
  <img className="wk-phone" src={asset(src)} alt={alt} loading="lazy" />
);

const PANELS = {
  laveen: {
    title: "A reservation platform that books, bills itself, and answers to AI.",
    text: "Agencies search live fares and issue tickets on the web, on a phone, or by asking Claude or ChatGPT. Every sale reaches the books on its own.",
    art: (
      <>
        <Screen src="work/laveen/wings-fares.webp" alt="Live fares in Wings" />
        <Phone src="work/laveen/wings-m-fares.webp" alt="Live fares on a phone" />
      </>
    ),
  },
  "peak-travel": {
    title: "A whole trip in one app, live on both stores.",
    text: "Tulip Booking is Peak Travel's app. eSIM is live today in 190+ countries; flights, hotels and transfers are coming soon to the same account and wallet.",
    art: (
      <>
        <Phone src="shots/tulip-esim.webp" alt="Tulip Booking's eSIM store" />
        <Phone src="shots/tulip-home.webp" alt="Tulip Booking's home screen" />
        <Phone src="shots/tulip-bookings.webp" alt="Bookings in Tulip Booking" />
      </>
    ),
  },
  "bnari-kodo": {
    title: "We built the system, not just the site.",
    text: "A bilingual website for a real estate company's clients, and the platform its team works in every day. Kurdish first, on desktop and on the phone.",
    art: (
      <>
        <Screen src="shots/bnari-app.webp" alt="Bnari Kodo's internal system" />
        <Phone src="shots/bnari-mobile.webp" alt="The same system on a phone" />
      </>
    ),
  },
};

export function Work() {
  return (
    <div id="work">
      {shownClients().map((c) => {
        const p = PANELS[c.id];
        if (!p)
          throw new Error(`No home panel for "${c.id}" (src/site/sections/Work.jsx)`);
        return (
          <section key={c.id} className={`wk wk-${c.id}`}>
            <div className="wk-copy">
              <p className="wk-name">
                {c.name}
              </p>
              <h2>{p.title}</h2>
              <p>{p.text}</p>
              <a className="more" href={`#${c.anchor}`}>
                See the {c.name} case
              </a>
            </div>
            <div className="wk-art">{p.art}</div>
          </section>
        );
      })}
    </div>
  );
}

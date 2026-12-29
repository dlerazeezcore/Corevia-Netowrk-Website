import React from "react";
import { shownClients } from "../data/clients";
import { CasePage } from "./clients";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Sale } from "./sections/Sale";
import { Work } from "./sections/Work";
import { Approach, Capabilities } from "./sections/Company";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

const readHash = () => window.location.hash.slice(1);

/** #<client anchor> opens that client's case study; any other hash is a place on the home page. */
export function App() {
  const [hash, setHash] = React.useState(readHash);
  const client = shownClients().find((c) => c.anchor === hash);
  React.useEffect(() => {
    const onHash = () => setHash(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  React.useLayoutEffect(() => {
    const target = !client && hash && document.getElementById(hash);
    if (target) target.scrollIntoView();
    else if (client) window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, client]);
  return (
    <>
      <Header />
      {client ? (
        <CasePage key={client.id} client={client} />
      ) : (
        <main>
          <Hero />
          <Sale />
          <Work />
          <Capabilities />
          <Approach />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  );
}

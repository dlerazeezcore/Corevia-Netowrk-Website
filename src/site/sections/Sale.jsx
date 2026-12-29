import React from "react";
import { SALE } from "../content";

/** What "connected" means: one lime line carries a sale from the question to the books. */
export function Sale() {
  const ref = React.useRef(null);
  const [drawn, setDrawn] = React.useState(false);
  React.useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setDrawn(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="wide">
          Most companies run on five systems that never talk to each other. We
          build the one that does.
        </h2>
        <ol ref={ref} className={`sale${drawn ? " is-drawn" : ""}`}>
          {SALE.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="note">
          One sale on the platform we set up for Laveen, with a sample price.
        </p>
      </div>
    </section>
  );
}

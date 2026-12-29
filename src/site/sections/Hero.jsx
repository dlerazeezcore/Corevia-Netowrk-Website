import { asset } from "../layout";

/** Three clients' real products on one stage, cropped by the bottom of the first screen. */
export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-copy">
        <h1>The software your business actually runs on.</h1>
        <div>
          <p>
            We design the product, engineer the platform, wire it into
            accounting and HR, and open it to AI assistants. One team, one
            system.
          </p>
          <div className="hero-act">
            <a className="btn" href="#contact">
              Start a project
            </a>
            <a className="more" href="#work">
              See the work
            </a>
          </div>
        </div>
      </div>
      <div className="stage">
        <img
          className="st-back"
          src={asset("shots/bnari-app.webp")}
          width="1920"
          height="1230"
          alt="Bnari Kodo's internal system, in Kurdish"
        />
        <img
          className="st-front"
          src={asset("work/laveen/wings-search.webp")}
          width="2160"
          height="1350"
          alt="Wings, Laveen's reservation platform"
        />
        <img
          className="st-phone st-only-small"
          src={asset("work/laveen/wings-m-search.webp")}
          width="780"
          height="1688"
          alt="Wings on a phone"
        />
        <img
          className="st-phone st-tulip"
          src={asset("shots/tulip-home.webp")}
          width="786"
          height="1600"
          alt="Tulip Booking, Peak Travel's app"
        />
        <img
          className="st-phone st-only-small"
          src={asset("shots/bnari-mobile.webp")}
          width="786"
          height="1600"
          alt="Bnari Kodo's system on a phone"
        />
      </div>
    </section>
  );
}

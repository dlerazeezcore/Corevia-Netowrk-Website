// Peak Travel, with Tulip Booking shown as its product (Tulip is Peak Travel's, not a separate company:
// the owner, 2026-12-05). Layout: the shared case study (src/site/case/CaseStudy.jsx).
import { Button } from "../../../design/ui";
import { Icon } from "../../../design/icons";
import { CaseStudy, Em } from "../../case/CaseStudy";
import { asset, headingFont } from "../../layout";
import { StoreButton } from "../../visuals";
import { PeakBrandCard } from "./PeakBrand";
import { TulipTourGrid } from "./TulipTour";

const TULIP = {
  site: "https://tulipbookings.com",
  appStore: "https://apps.apple.com/us/app/tulip-booking/id6759516330",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.theesim.app&hl=en-US",
};

/** A product inside a client's case: its own small header, then its showcase. */
function ProductBlock({ id, mark, label, title, desc, actions, children }) {
  return (
    <div id={id} className="cs-product">
      <div data-reveal className="cv-reveal cs-product-head">
        <div style={{ maxWidth: 600 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}
          >
            {mark && (
              <img src={mark} alt="" style={{ width: 28, height: 28 }} />
            )}
            <span
              style={{ fontSize: 13, color: "var(--accent)", fontWeight: 600 }}
            >
              {label}
            </span>
          </div>
          <h4
            style={{
              ...headingFont,
              fontWeight: 700,
              fontSize: "clamp(1.5rem,2.4vw,2rem)",
              color: "#fff",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              margin: "0 0 14px",
            }}
          >
            {title}
          </h4>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: 16.5,
              lineHeight: 1.65,
              margin: 0,
              maxWidth: 540,
            }}
          >
            {desc}
          </p>
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}

export function PeakTravel({ client }) {
  return (
    <CaseStudy
      client={client}
      tinted
      headline="A travel house with a brand to match."
      lead={
        <>
          Peak Travel plans bespoke leisure and corporate travel with real
          advisors. We designed its identity, built its website, and delivered{" "}
          <Em>Tulip Booking</Em>, the app that carries the brand into people's
          pockets.
        </>
      }
      actions={
        <Button
          variant="primary"
          size="md"
          href="https://peaktravel.net"
          icon={Icon.ArrowRight}
        >
          Visit peaktravel.net
        </Button>
      }
    >
      <ProductBlock
        id="tulip"
        mark={asset("assets/tulip-mark.svg")}
        label="Tulip Booking · a Peak Travel product · designed & built by Corevia"
        title="A whole trip in one app, live on both stores."
        desc="eSIM is live today in 190+ countries; flights, hotels and transfers are coming soon to the same account and wallet. We designed the product and built it for Peak Travel, from the first sketch to the App Store."
        actions={
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 14,
            }}
          >
            <Button
              variant="primary"
              size="md"
              href={TULIP.site}
              icon={Icon.ArrowRight}
            >
              Visit tulipbookings.com
            </Button>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <StoreButton
                top="Download on the"
                big="App Store"
                href={TULIP.appStore}
              />
              <StoreButton
                top="Get it on"
                big="Google Play"
                href={TULIP.googlePlay}
              />
            </div>
          </div>
        }
      >
        <TulipTourGrid />
      </ProductBlock>
      <div className="cs-product">
        <PeakBrandCard />
      </div>
    </CaseStudy>
  );
}

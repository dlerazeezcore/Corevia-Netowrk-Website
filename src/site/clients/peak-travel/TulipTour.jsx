import * as u from "react/jsx-runtime";
import { asset, container, headingFont } from "../../layout";
import { Icon } from "../../../design/icons";
import { CaseHead } from "../../case/CaseHead";
import { Button } from "../../../design/ui";
import { StoreButton } from "../../visuals";

const TOUR_TINTS = {
  blue: {
    bg: "linear-gradient(170deg, rgba(25,103,210,0.16), rgba(25,103,210,0.06))",
    border: "rgba(25,103,210,0.38)",
    accent: "#7FB1F2",
  },
  green: {
    bg: "linear-gradient(170deg, rgba(16,185,129,0.14), rgba(16,185,129,0.05))",
    border: "rgba(16,185,129,0.32)",
    accent: "#57D9AC",
  },
  amber: {
    bg: "linear-gradient(170deg, rgba(245,158,11,0.13), rgba(245,158,11,0.05))",
    border: "rgba(245,158,11,0.30)",
    accent: "#F2C36B",
  },
};
function TourPhone({
  src: v,
  shot: z,
  title: M,
  scale: r = 0.6,
  crop: N = 380,
}) {
  const _ = Math.round(393 * r);
  return u.jsx("div", {
    style: {
      width: _,
      height: N,
      overflow: "hidden",
      borderRadius: "34px 34px 0 0",
      boxShadow: "0 30px 60px -18px rgba(0,0,0,0.6)",
    },
    children: u.jsx("img", {
      src: asset(z),
      alt: M,
      style: {
        width: _,
        height: "auto",
        display: "block",
      },
    }),
  });
}
function TourCard({
  tint: v,
  wide: z,
  eyebrow: M,
  title: r,
  desc: N,
  cta: _,
  src: O,
  shot: w,
}) {
  const b = TOUR_TINTS[v];
  return u.jsxs("div", {
    className: `cv3-tcard${z ? " cv3-tcard-wide" : ""} cv-reveal`,
    "data-reveal": !0,
    style: {
      background: b.bg,
      borderColor: b.border,
    },
    children: [
      u.jsxs("div", {
        className: "cv3-tcard-copy",
        children: [
          u.jsx("span", {
            className: "cv3-teyebrow",
            style: {
              color: b.accent,
            },
            children: M,
          }),
          u.jsx("h3", {
            style: {
              ...headingFont,
              fontWeight: 700,
              fontSize: "clamp(1.4rem,2.2vw,1.8rem)",
              color: "#fff",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              margin: 0,
            },
            children: r,
          }),
          u.jsx("p", {
            style: {
              color: "var(--text-secondary)",
              fontSize: 15.5,
              lineHeight: 1.6,
              margin: 0,
            },
            children: N,
          }),
          u.jsxs("a", {
            className: "cv3-tcta",
            href: "https://tulipbookings.com",
            target: "_blank",
            rel: "noopener noreferrer",
            style: {
              borderColor: b.border,
              marginTop: 6,
            },
            children: [
              _,
              " ",
              u.jsx(Icon.ArrowRight, {
                size: 16,
              }),
            ],
          }),
        ],
      }),
      u.jsx("div", {
        className: "cv3-tcard-phone",
        children: u.jsx(TourPhone, {
          src: O,
          shot: w,
          title: `Tulip Booking — ${M}`,
          scale: z ? 0.66 : 0.6,
          crop: z ? 468 : 375,
        }),
      }),
    ],
  });
}
function TulipTourGrid() {
  return u.jsxs("div", {
    className: "cv3-tourgrid",
    children: [
      u.jsx(TourCard, {
        wide: !0,
        tint: "blue",
        eyebrow: "Home & Search",
        title: "Every essential service, on one screen.",
        desc: "Flights, hotels, eSIM and transfers — the whole trip starts from a single search. One account, one wallet, one place to plan it all.",
        cta: "Explore the app",
        src: asset("ui_kits/corevia-website/tulip-embed.html"),
        shot: "shots/tulip-home.png",
      }),
      u.jsx(TourCard, {
        tint: "green",
        eyebrow: "eSIM Store",
        title: "Instant data in 190+ countries.",
        desc: "Land connected. Plans by region and duration, activated in a tap.",
        cta: "Browse eSIM plans",
        src: asset("ui_kits/corevia-website/tulip-embed-esim.html"),
        shot: "shots/tulip-esim.png",
      }),
      u.jsx(TourCard, {
        tint: "amber",
        eyebrow: "Bookings",
        title: "Every booking, one timeline.",
        desc: "Trips, confirmations and history — organized and always at hand.",
        cta: "See how trips work",
        src: asset("ui_kits/corevia-website/tulip-embed-bookings.html"),
        shot: "shots/tulip-bookings.png",
      }),
    ],
  });
}

export { TourCard, TulipTourGrid };

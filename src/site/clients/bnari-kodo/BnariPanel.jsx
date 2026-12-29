import React from "react";
import * as u from "react/jsx-runtime";
import { asset, container, headingFont } from "../../layout";
import { CaseHead } from "../../case/CaseHead";
import { BrowserFrame } from "../../visuals";

const BNARI = {
  navyDeep: "#081729",
  gold: "#C8A45D",
  goldSoft: "#D9BC7F",
  goldDim: "rgba(200,164,93,0.35)",
  goldBg: "rgba(200,164,93,0.10)",
};
function BnariTab({ active: v, onClick: z, children: M }) {
  return u.jsx("button", {
    onClick: z,
    style: {
      fontFamily: "var(--font-heading)",
      fontSize: 13.5,
      fontWeight: 600,
      cursor: "pointer",
      padding: "9px 18px",
      borderRadius: 999,
      transition: "all var(--dur-base) var(--ease-out)",
      background: v ? BNARI.gold : "transparent",
      color: v ? BNARI.navyDeep : BNARI.goldSoft,
      border: `1px solid ${v ? BNARI.gold : BNARI.goldDim}`,
    },
    children: M,
  });
}
function BnariPhone() {
  const z = Math.round(220.08),
    M = Math.round(800 * 0.56);
  return u.jsxs("div", {
    style: {
      width: z + 16,
      borderRadius: 42,
      background: "#0A0E14",
      border: "1px solid rgba(200,164,93,0.35)",
      padding: 8,
      boxShadow: "0 34px 70px -24px rgba(0,0,0,0.8)",
      position: "relative",
    },
    children: [
      u.jsx("div", {
        style: {
          position: "absolute",
          top: 8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 84,
          height: 17,
          background: "#0A0E14",
          borderRadius: "0 0 12px 12px",
          zIndex: 2,
        },
      }),
      u.jsx("div", {
        style: {
          width: z,
          height: M,
          overflow: "hidden",
          borderRadius: 34,
        },
        children: u.jsx("img", {
          src: asset("shots/bnari-mobile.webp"),
          alt: "Bnari Kodo — mobile app",
          style: {
            width: z,
            height: M,
            display: "block",
          },
        }),
      }),
    ],
  });
}
function BnariShowcase() {
  const [v, z] = React.useState("system"),
    r = [
      "Properties & availabilities",
      "Official Sorani contracts",
      "Payments · expenses · reports",
      "Kurdish-first · کوردی / EN",
    ];
  return u.jsxs("div", {
    "data-reveal": !0,
    className: "cv-reveal cv3-bnari-panel",
    style: {
      transitionDelay: "100ms",
    },
    children: [
      u.jsx("div", {
        className: "cv3-bnari-grid",
      }),
      u.jsx("div", {
        className: "cv3-bnari-glow",
      }),
      u.jsxs("div", {
        style: {
          position: "relative",
          zIndex: 1,
        },
        children: [
          u.jsxs("div", {
            className: "cv3-bnari-head",
            children: [
              u.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                },
                children: [
                  u.jsx("img", {
                    src: asset("vendor/bnari/assets/logo-mark-bare.svg"),
                    alt: "",
                    style: {
                      width: 46,
                      height: 46,
                    },
                  }),
                  u.jsxs("div", {
                    children: [
                      u.jsx("div", {
                        style: {
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: 23,
                          fontWeight: 600,
                          letterSpacing: "0.18em",
                          color: "#F3EFE6",
                          whiteSpace: "nowrap",
                        },
                        children: "BNARI KODO",
                      }),
                      u.jsx("div", {
                        style: {
                          ...headingFont,
                          fontSize: 10.5,
                          fontWeight: 600,
                          letterSpacing: "0.22em",
                          textTransform: "uppercase",
                          color: BNARI.gold,
                          marginTop: 3,
                        },
                        children: "Real Estate · Erbil",
                      }),
                    ],
                  }),
                ],
              }),
              u.jsxs("div", {
                style: {
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                },
                children: [
                  u.jsx(BnariTab, {
                    active: v === "system",
                    onClick: () => z("system"),
                    children: "Internal system",
                  }),
                  u.jsx(BnariTab, {
                    active: v === "site",
                    onClick: () => z("site"),
                    children: "Company website",
                  }),
                ],
              }),
            ],
          }),
          u.jsxs("div", {
            className: "cv3-live-chip",
            style: {
              marginTop: 22,
            },
            children: [
              u.jsx("span", {
                className: "cv3-golddot",
              }),
              "Screens from the real product — switch between the system and the website.",
            ],
          }),
          u.jsxs("div", {
            className: "cv3-bnari-stage",
            children: [
              u.jsxs("div", {
                children: [
                  u.jsxs("div", {
                    className: "cv3-vis-label",
                    children: [
                      "Desktop · ",
                      v === "system" ? "Internal system" : "Company website",
                    ],
                  }),
                  u.jsx("div", {
                    style: {
                      display: v === "system" ? "block" : "none",
                    },
                    children: u.jsx(BrowserFrame, {
                      src: asset("vendor/bnari/ui_kits/app/index.html?demo=1"),
                      shot: asset("shots/bnari-app.webp"),
                      url: "app.bnarikodo.com",
                      designW: 1280,
                      designH: 820,
                      accent: !0,
                    }),
                  }),
                  u.jsx("div", {
                    style: {
                      display: v === "site" ? "block" : "none",
                    },
                    children: u.jsx(BrowserFrame, {
                      src: asset("vendor/bnari/ui_kits/marketing/index.html"),
                      shot: asset("shots/bnari-site.webp"),
                      url: "bnarikodo.com",
                      designW: 1280,
                      designH: 900,
                      accent: !0,
                    }),
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "cv3-bnari-mobilecol",
                children: [
                  u.jsx("div", {
                    className: "cv3-vis-label",
                    children: "Mobile · the same system",
                  }),
                  u.jsx(BnariPhone, {}),
                ],
              }),
            ],
          }),
          u.jsx("div", {
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginTop: 26,
            },
            children: r.map((N) =>
              u.jsxs(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12.5,
                    fontWeight: 600,
                    fontFamily: "var(--font-heading)",
                    color: BNARI.goldSoft,
                    background: BNARI.goldBg,
                    border: `1px solid ${BNARI.goldDim}`,
                    borderRadius: 999,
                    padding: "7px 14px",
                  },
                  children: [
                    u.jsx("span", {
                      style: {
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: BNARI.gold,
                        flexShrink: 0,
                      },
                    }),
                    N,
                  ],
                },
                N,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}

export { BNARI, BnariShowcase };

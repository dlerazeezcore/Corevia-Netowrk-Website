import * as u from "react/jsx-runtime";
import { container, headingFont } from "../../layout";

function PeakBrandCard() {
  const v = [
    ["68k+", "journeys curated"],
    ["120", "countries served"],
    ["4.9★", "average rating"],
  ];
  return u.jsxs("div", {
    className: "cv3-peak-card cv-reveal",
    "data-reveal": !0,
    children: [
      u.jsxs("div", {
        children: [
          u.jsx("div", {
            className: "cv3-peak-stats",
            children: v.map(([z, M]) =>
              u.jsxs(
                "div",
                {
                  children: [
                    u.jsx("div", {
                      style: {
                        ...headingFont,
                        fontWeight: 700,
                        fontSize: 26,
                        color: "#fff",
                        letterSpacing: "-0.02em",
                      },
                      children: z,
                    }),
                    u.jsx("div", {
                      style: {
                        fontSize: 13,
                        color: "var(--text-faint)",
                        marginTop: 3,
                      },
                      children: M,
                    }),
                  ],
                },
                M,
              ),
            ),
          }),
        ],
      }),
      u.jsxs("div", {
        className: "cv3-peak-brand",
        children: [
          u.jsxs("div", {
            className: "cv3-peak-arcs",
            children: [u.jsx("span", {}), u.jsx("span", {}), u.jsx("span", {})],
          }),
          u.jsxs("div", {
            style: {
              position: "relative",
            },
            children: [
              u.jsxs("div", {
                style: {
                  ...headingFont,
                  fontSize: "clamp(30px, 3vw, 42px)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                },
                children: [
                  u.jsx("span", {
                    style: {
                      fontWeight: 700,
                      color: "#fff",
                    },
                    children: "Peak",
                  }),
                  u.jsx("span", {
                    style: {
                      fontWeight: 300,
                      color: "#9AA3B0",
                    },
                    children: "Travel",
                  }),
                ],
              }),
              u.jsx("div", {
                style: {
                  ...headingFont,
                  fontSize: 11.5,
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#C8A24B",
                  marginTop: 14,
                },
                children: "A travel house, not a booking site",
              }),
            ],
          }),
          u.jsxs("div", {
            style: {
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            },
            children: [
              u.jsx("div", {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                },
                children: [
                  "Bespoke journeys",
                  "Corporate travel",
                  "Visa & concierge",
                ].map((z) =>
                  u.jsx(
                    "span",
                    {
                      style: {
                        ...headingFont,
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#D9C08A",
                        border: "1px solid rgba(200,162,75,0.35)",
                        background: "rgba(200,162,75,0.10)",
                        borderRadius: 999,
                        padding: "6px 13px",
                      },
                      children: z,
                    },
                    z,
                  ),
                ),
              }),
              u.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 10,
                  paddingTop: 16,
                  borderTop: "1px solid rgba(200,162,75,0.25)",
                },
                children: [
                  u.jsx("span", {
                    style: {
                      ...headingFont,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#081B3A",
                      background: "#C8A24B",
                      borderRadius: 999,
                      padding: "4px 10px",
                    },
                    children: "Coming soon",
                  }),
                  u.jsxs("span", {
                    style: {
                      fontSize: 13.5,
                      color: "#B9C2CE",
                    },
                    children: [
                      u.jsx("b", {
                        style: {
                          color: "#fff",
                        },
                        children: "Tulip B2B",
                      }),
                      " — corporate travel console",
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export { PeakBrandCard };

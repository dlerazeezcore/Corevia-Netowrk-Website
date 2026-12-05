import React from "react";
import * as u from "react/jsx-runtime";
import { usePointerGlow } from "../motion";
import { container, headingFont } from "../layout";
import { Button } from "../../design/ui";
import { Icon } from "../../design/icons";
import { HeroStage } from "../visuals";

function Hero({ onNav: v }) {
  const z = React.useRef(null);
  return (
    usePointerGlow(z),
    u.jsxs("section", {
      id: "home",
      ref: z,
      className: "cv-hero",
      style: {
        position: "relative",
        overflow: "hidden",
        paddingTop: 148,
        paddingBottom: 84,
      },
      children: [
        u.jsxs("div", {
          style: {
            position: "absolute",
            inset: 0,
            zIndex: 0,
          },
          children: [
            u.jsx("div", {
              style: {
                position: "absolute",
                top: "4%",
                left: "-12%",
                width: "44%",
                height: "55%",
                background: "var(--lime-08)",
                filter: "blur(130px)",
                borderRadius: 9999,
              },
            }),
            u.jsx("div", {
              style: {
                position: "absolute",
                bottom: "-6%",
                right: "-12%",
                width: "48%",
                height: "58%",
                background: "rgba(23,63,255,0.13)",
                filter: "blur(130px)",
                borderRadius: 9999,
              },
            }),
            u.jsx("div", {
              className: "cv-gridlines",
            }),
            u.jsx("div", {
              className: "cv-spotlight",
            }),
          ],
        }),
        u.jsx("div", {
          style: {
            ...container,
            position: "relative",
            zIndex: 1,
          },
          children: u.jsxs("div", {
            className: "cv-hero-grid",
            children: [
              u.jsxs("div", {
                children: [
                  u.jsxs("div", {
                    className: "cv-rise",
                    style: {
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "7px 15px",
                      borderRadius: 999,
                      border: "1px solid var(--border-default)",
                      background: "rgba(22,22,22,0.55)",
                      marginBottom: 30,
                    },
                    children: [
                      u.jsx("span", {
                        className: "cv-livedot",
                      }),
                      u.jsx("span", {
                        style: {
                          fontSize: 13,
                          color: "var(--text-secondary)",
                          fontWeight: 500,
                        },
                        children:
                          "Technology studio — product, platform and AI",
                      }),
                    ],
                  }),
                  u.jsxs("h1", {
                    className: "cv-rise cv-d1",
                    style: {
                      ...headingFont,
                      fontWeight: 700,
                      fontSize: "clamp(2.6rem, 5.3vw, 4.5rem)",
                      lineHeight: 1.02,
                      letterSpacing: "-0.035em",
                      color: "#fff",
                      margin: 0,
                    },
                    children: [
                      "The software your business ",
                      u.jsx("span", {
                        className: "cv4-mark",
                        children: "actually",
                      }),
                      " runs on",
                      u.jsx("span", {
                        style: {
                          color: "var(--accent)",
                        },
                        children: ".",
                      }),
                    ],
                  }),
                  u.jsx("p", {
                    className: "cv-rise cv-d2",
                    style: {
                      fontSize: "clamp(1.05rem, 1.5vw, 1.22rem)",
                      color: "var(--text-muted)",
                      lineHeight: 1.65,
                      maxWidth: 530,
                      margin: "28px 0 36px",
                    },
                    children:
                      "We design the product, engineer the platform, wire it into accounting and HR, and open it to AI assistants. One team, so the whole company moves as one system.",
                  }),
                  u.jsxs("div", {
                    className: "cv-rise cv-d3",
                    style: {
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 14,
                      marginBottom: 40,
                    },
                    children: [
                      u.jsx(Button, {
                        variant: "primary",
                        size: "lg",
                        href: "#contact",
                        onClick: v,
                        icon: Icon.ArrowRight,
                        children: "Start a project",
                      }),
                      u.jsx(Button, {
                        variant: "secondary",
                        size: "lg",
                        href: "#work",
                        onClick: v,
                        children: "See the work",
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    className: "cv-rise cv-d3 cv4-proof",
                    children: [
                      ["Web + mobile", "One product, every screen"],
                      ["MCP-ready", "Works with Claude and ChatGPT"],
                      ["Zero re-typing", "Sales post to the books"],
                    ].map(([M, r]) =>
                      u.jsxs(
                        "div",
                        {
                          children: [
                            u.jsx("span", {
                              style: {
                                ...headingFont,
                                fontWeight: 600,
                                fontSize: 16,
                                color: "#fff",
                              },
                              children: M,
                            }),
                            u.jsx("span", {
                              style: {
                                fontSize: 13,
                                color: "var(--text-faint)",
                              },
                              children: r,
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
                className: "cv-rise cv-d2 cv-hero-visual",
                children: [
                  u.jsx(HeroStage, {}),
                  u.jsxs("p", {
                    className: "cv4-stage-cap",
                    children: [
                      u.jsx("span", {
                        className: "cv-livedot",
                      }),
                      "Shown: the reservation platform we set up for Laveen — web, mobile, AI and accounting, connected.",
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    })
  );
}

export { Hero };

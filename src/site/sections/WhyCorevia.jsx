import * as u from "react/jsx-runtime";
import { container, headingFont } from "../layout";
import { Eyebrow } from "../../design/ui";
import { STATS } from "../content";
import { CountUp } from "../motion";

function WhyCorevia() {
  return u.jsx("section", {
    style: {
      padding: "var(--section-y) 0 var(--space-20)",
    },
    children: u.jsxs("div", {
      style: container,
      children: [
        u.jsxs("div", {
          "data-reveal": !0,
          className: "cv-reveal",
          children: [
            u.jsx(Eyebrow, {
              children: "Why Corevia",
            }),
            u.jsxs("p", {
              className: "cv4-statement",
              children: [
                "Most companies run on five systems that never talk to each other. ",
                u.jsx("b", {
                  children: "We build the one that does",
                }),
                " — the product your customers use, the platform your team works in, the books that update themselves, and the AI layer on top.",
              ],
            }),
          ],
        }),
        u.jsx("div", {
          "data-reveal": !0,
          className: "cv-reveal cv-stat-band",
          style: {
            marginTop: 64,
          },
          children: STATS.map((v, z) =>
            u.jsxs(
              "div",
              {
                className: "cv-stat-cell",
                children: [
                  u.jsx(CountUp, {
                    to: v.to,
                    suffix: v.suffix,
                    style: {
                      ...headingFont,
                      fontWeight: 700,
                      fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
                      color: "#fff",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      display: "block",
                    },
                  }),
                  u.jsx("span", {
                    style: {
                      display: "block",
                      marginTop: 12,
                      fontSize: 14,
                      color: "var(--text-muted)",
                      lineHeight: 1.5,
                      maxWidth: 210,
                    },
                    children: v.label,
                  }),
                ],
              },
              z,
            ),
          ),
        }),
      ],
    }),
  });
}

export { WhyCorevia };

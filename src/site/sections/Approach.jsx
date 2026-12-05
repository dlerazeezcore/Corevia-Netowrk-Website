import * as u from "react/jsx-runtime";
import { container, headingFont } from "../layout";
import { Eyebrow } from "../../design/ui";
import { PRINCIPLES, PROCESS } from "../content";

function Approach() {
  return u.jsx("section", {
    id: "approach",
    style: {
      padding: "var(--section-y) 0",
    },
    children: u.jsxs("div", {
      style: container,
      children: [
        u.jsxs("div", {
          "data-reveal": !0,
          className: "cv-reveal",
          style: {
            marginBottom: 48,
            maxWidth: 700,
          },
          children: [
            u.jsx(Eyebrow, {
              children: "How we work",
            }),
            u.jsx("h2", {
              style: {
                ...headingFont,
                fontWeight: 700,
                fontSize: "clamp(2.1rem,3.6vw,3rem)",
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                margin: "18px 0 0",
              },
              children: "Built properly, connected completely.",
            }),
          ],
        }),
        u.jsx("div", {
          className: "cv4-principles",
          children: PRINCIPLES.map((v, z) =>
            u.jsxs(
              "div",
              {
                "data-reveal": !0,
                className: "cv-reveal cv4-principle",
                style: {
                  transitionDelay: `${z * 80}ms`,
                },
                children: [
                  u.jsx("span", {
                    className: "cv4-principle-ic",
                    children: u.jsx(v.icon, {
                      size: 22,
                    }),
                  }),
                  u.jsx("h3", {
                    children: v.title,
                  }),
                  u.jsx("p", {
                    children: v.desc,
                  }),
                ],
              },
              v.title,
            ),
          ),
        }),
        u.jsxs("div", {
          className: "cv-proc-grid",
          style: {
            marginTop: 72,
          },
          children: [
            u.jsx("div", {
              className: "cv-proc-line",
            }),
            PROCESS.map((v, z) =>
              u.jsxs(
                "div",
                {
                  "data-reveal": !0,
                  className: "cv-reveal cv-proc-step",
                  style: {
                    transitionDelay: `${z * 90}ms`,
                  },
                  children: [
                    u.jsx("div", {
                      className: "cv-proc-dot",
                      children: u.jsx("span", {}),
                    }),
                    u.jsx("div", {
                      style: {
                        ...headingFont,
                        fontWeight: 700,
                        fontSize: 14,
                        color: "var(--accent)",
                        margin: "22px 0 12px",
                      },
                      children: v.n,
                    }),
                    u.jsx("h3", {
                      style: {
                        ...headingFont,
                        fontWeight: 600,
                        fontSize: 21,
                        color: "#fff",
                        margin: "0 0 10px",
                      },
                      children: v.title,
                    }),
                    u.jsx("p", {
                      style: {
                        color: "var(--text-muted)",
                        fontSize: 14.5,
                        lineHeight: 1.6,
                        margin: 0,
                      },
                      children: v.desc,
                    }),
                  ],
                },
                v.n,
              ),
            ),
          ],
        }),
      ],
    }),
  });
}

export { Approach };

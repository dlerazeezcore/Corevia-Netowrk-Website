import * as u from "react/jsx-runtime";
import { container, headingFont } from "../layout";
import { Button, Eyebrow } from "../../design/ui";
import { Icon } from "../../design/icons";
import { CAPABILITIES } from "../content";

function Capabilities() {
  return u.jsx("section", {
    id: "capabilities",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--bg-section)",
      borderTop: "1px solid rgba(58,58,58,0.4)",
    },
    children: u.jsx("div", {
      style: container,
      children: u.jsxs("div", {
        className: "cv4-caps",
        children: [
          u.jsxs("div", {
            "data-reveal": !0,
            className: "cv-reveal cv4-caps-head",
            children: [
              u.jsx(Eyebrow, {
                children: "What we do",
              }),
              u.jsx("h2", {
                style: {
                  ...headingFont,
                  fontWeight: 700,
                  fontSize: "clamp(2.1rem,3.6vw,3rem)",
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  margin: "18px 0 20px",
                },
                children: "Six disciplines. One team.",
              }),
              u.jsx("p", {
                style: {
                  color: "var(--text-muted)",
                  fontSize: 16.5,
                  lineHeight: 1.65,
                  margin: "0 0 28px",
                  maxWidth: 380,
                },
                children:
                  "Most projects need three or four of these at once. Having them under one roof is why the product, the platform and the back office end up agreeing with each other.",
              }),
              u.jsx(Button, {
                variant: "secondary",
                size: "md",
                href: "#contact",
                icon: Icon.ArrowRight,
                children: "Talk through a project",
              }),
            ],
          }),
          u.jsx("div", {
            className: "cv4-caps-list",
            children: CAPABILITIES.map((v, z) =>
              u.jsxs(
                "div",
                {
                  "data-reveal": !0,
                  className: "cv-reveal cv4-cap",
                  style: {
                    transitionDelay: `${z * 50}ms`,
                  },
                  children: [
                    u.jsx("span", {
                      className: "cv4-cap-n",
                      children: v.n,
                    }),
                    u.jsxs("div", {
                      children: [
                        u.jsx("h3", {
                          children: v.title,
                        }),
                        u.jsx("p", {
                          children: v.desc,
                        }),
                        u.jsx("div", {
                          className: "cv4-cap-tags",
                          children: v.tags.map((M) =>
                            u.jsx(
                              "span",
                              {
                                children: M,
                              },
                              M,
                            ),
                          ),
                        }),
                      ],
                    }),
                    u.jsx("span", {
                      className: "cv4-cap-arrow",
                      children: u.jsx(Icon.ArrowUpRight, {
                        size: 20,
                      }),
                    }),
                  ],
                },
                v.n,
              ),
            ),
          }),
        ],
      }),
    }),
  });
}

export { Capabilities };

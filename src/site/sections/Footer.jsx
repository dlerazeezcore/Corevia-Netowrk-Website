import * as u from "react/jsx-runtime";
import { clientSites } from "../../data/clients";
import { asset, container } from "../layout";
import { NAV } from "../content";

function Footer({ onNav: v }) {
  return u.jsx("footer", {
    style: {
      background: "var(--bg-deep)",
      borderTop: "1px solid rgba(58,58,58,0.4)",
      padding: "64px 0 38px",
    },
    children: u.jsxs("div", {
      style: container,
      children: [
        u.jsxs("div", {
          className: "cv-foot-top",
          children: [
            u.jsxs("div", {
              children: [
                u.jsx("img", {
                  src: asset("assets/corevia-logo.svg"),
                  alt: "Corevia Network",
                  style: {
                    height: 38,
                    filter: "brightness(0) invert(1)",
                    marginBottom: 20,
                  },
                }),
                u.jsx("p", {
                  style: {
                    color: "var(--text-muted)",
                    fontSize: 16,
                    maxWidth: 340,
                    margin: 0,
                    lineHeight: 1.6,
                  },
                  children:
                    "Product, platform and AI — designed, built and connected by one team.",
                }),
              ],
            }),
            u.jsxs("div", {
              children: [
                u.jsx("p", {
                  style: {
                    fontSize: 12,
                    color: "var(--text-faint)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: ".1em",
                    margin: "0 0 18px",
                  },
                  children: "Navigate",
                }),
                u.jsx("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  },
                  children: NAV.map((z) =>
                    u.jsx(
                      "a",
                      {
                        href: z.href,
                        onClick: v,
                        className: "cv-footlink",
                        style: {
                          fontSize: 15,
                          color: "var(--text-muted)",
                        },
                        children: z.name,
                      },
                      z.name,
                    ),
                  ),
                }),
              ],
            }),
            u.jsxs("div", {
              children: [
                u.jsx("p", {
                  style: {
                    fontSize: 12,
                    color: "var(--text-faint)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: ".1em",
                    margin: "0 0 18px",
                  },
                  children: "Client sites",
                }),
                u.jsx("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  },
                  children: clientSites().map(([z, M]) =>
                    u.jsx(
                      "a",
                      {
                        href: M,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "cv-footlink",
                        style: {
                          fontSize: 15,
                          color: "var(--text-muted)",
                        },
                        children: z,
                      },
                      z,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        u.jsxs("div", {
          style: {
            paddingTop: 26,
            borderTop: "1px solid rgba(58,58,58,0.4)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 16,
          },
          children: [
            u.jsxs("p", {
              style: {
                fontSize: 13,
                color: "var(--text-faint)",
                margin: 0,
              },
              children: [
                "© ",
                new Date().getFullYear(),
                " Corevia Network. All rights reserved.",
              ],
            }),
            u.jsxs("div", {
              style: {
                display: "flex",
                gap: 16,
              },
              children: [
                u.jsx("a", {
                  href: "#",
                  className: "cv-footlink",
                  style: {
                    fontSize: 13,
                    color: "var(--text-faint)",
                  },
                  children: "Privacy",
                }),
                u.jsx("span", {
                  style: {
                    color: "var(--border-strong)",
                  },
                  children: "·",
                }),
                u.jsx("a", {
                  href: "#",
                  className: "cv-footlink",
                  style: {
                    fontSize: 13,
                    color: "var(--text-faint)",
                  },
                  children: "Terms",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}

export { Footer };

import React from "react";
import * as u from "react/jsx-runtime";
import { container, headingFont } from "../layout";
import { Button, Eyebrow, IconTile } from "../../design/ui";
import { Icon } from "../../design/icons";

function Contact() {
  const [v, z] = React.useState("idle"),
    M = (r) => {
      r.preventDefault();
      const N = new FormData(r.currentTarget),
        _ = (N.get("name") || "").toString().trim(),
        O = (N.get("company") || "").toString().trim(),
        w = `Project enquiry — ${_}${O ? ` (${O})` : ""}`,
        b = `${N.get("message") || ""}

${_}${
          O
            ? `
${O}`
            : ""
        }
${N.get("email") || ""}`;
      (z("success"),
        (window.location.href = `mailto:info@corevia-network.com?subject=${encodeURIComponent(w)}&body=${encodeURIComponent(b)}`));
    };
  return u.jsxs("section", {
    id: "contact",
    style: {
      padding: "var(--section-y) 0",
      background: "var(--bg-section)",
      borderTop: "1px solid rgba(58,58,58,0.4)",
      position: "relative",
      overflow: "hidden",
    },
    children: [
      u.jsx("div", {
        className: "cv4-contact-glow",
      }),
      u.jsx("div", {
        style: {
          ...container,
          position: "relative",
        },
        children: u.jsxs("div", {
          className: "cv-grid2",
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
          },
          children: [
            u.jsxs("div", {
              "data-reveal": !0,
              className: "cv-reveal",
              children: [
                u.jsx(Eyebrow, {
                  children: "Start a project",
                }),
                u.jsx("h2", {
                  style: {
                    ...headingFont,
                    fontWeight: 700,
                    fontSize: "clamp(2.2rem,4vw,3.3rem)",
                    color: "#fff",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.04,
                    margin: "18px 0 22px",
                  },
                  children: "Tell us what your business runs on today.",
                }),
                u.jsx("p", {
                  style: {
                    fontSize: 18,
                    color: "var(--text-muted)",
                    lineHeight: 1.65,
                    marginBottom: 32,
                    maxWidth: 450,
                  },
                  children:
                    "A product to design, a platform to build, or systems that should finally talk to each other. Send a few lines and we'll come back with how we'd approach it.",
                }),
                u.jsx("ul", {
                  className: "cv4-contact-list",
                  children: [
                    "A reply from the people who would do the work",
                    "A clear scope before anything is built",
                    "One team from first sketch to support",
                  ].map((r) =>
                    u.jsxs(
                      "li",
                      {
                        children: [
                          u.jsx(Icon.Check, {
                            size: 16,
                            strokeWidth: 2.4,
                          }),
                          u.jsx("span", {
                            children: r,
                          }),
                        ],
                      },
                      r,
                    ),
                  ),
                }),
                u.jsxs("div", {
                  style: {
                    paddingTop: 26,
                    borderTop: "1px solid rgba(58,58,58,0.5)",
                  },
                  children: [
                    u.jsx("p", {
                      style: {
                        fontSize: 12,
                        color: "var(--text-faint)",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: ".1em",
                        margin: "0 0 6px",
                      },
                      children: "Email",
                    }),
                    u.jsx("a", {
                      href: "mailto:info@corevia-network.com",
                      style: {
                        fontSize: 19,
                        fontWeight: 500,
                        color: "#fff",
                      },
                      children: "info@corevia-network.com",
                    }),
                  ],
                }),
              ],
            }),
            u.jsx("div", {
              "data-reveal": !0,
              className: "cv-reveal",
              style: {
                transitionDelay: "100ms",
              },
              children: u.jsx("div", {
                style: {
                  background: "var(--surface-card)",
                  padding: 38,
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid var(--border-default)",
                  boxShadow: "var(--shadow-lg)",
                },
                children:
                  v === "success"
                    ? u.jsxs("div", {
                        style: {
                          minHeight: 360,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        },
                        children: [
                          u.jsx("span", {
                            className: "cv-pop",
                            style: {
                              color: "var(--accent)",
                            },
                            children: u.jsx(Icon.CheckCircle2, {
                              size: 68,
                            }),
                          }),
                          u.jsx("h3", {
                            style: {
                              ...headingFont,
                              fontWeight: 700,
                              fontSize: 26,
                              color: "#fff",
                              margin: "20px 0 12px",
                            },
                            children: "One step left",
                          }),
                          u.jsxs("p", {
                            style: {
                              color: "var(--text-muted)",
                              fontSize: 16,
                              margin: 0,
                              maxWidth: 380,
                              lineHeight: 1.6,
                            },
                            children: [
                              "Your email app should open with the message ready — press send there. If it doesn't open, write to us at ",
                              u.jsx("a", {
                                href: "mailto:info@corevia-network.com",
                                style: {
                                  color: "var(--accent)",
                                  fontWeight: 600,
                                },
                                children: "info@corevia-network.com",
                              }),
                              ".",
                            ],
                          }),
                        ],
                      })
                    : u.jsxs("form", {
                        onSubmit: M,
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: 20,
                        },
                        children: [
                          u.jsxs("div", {
                            className: "cv-grid2",
                            style: {
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr",
                              gap: 20,
                            },
                            children: [
                              u.jsx(IconTile, {
                                label: "Full name",
                                id: "name",
                                name: "name",
                                required: !0,
                              }),
                              u.jsx(IconTile, {
                                label: "Company",
                                id: "company",
                                name: "company",
                              }),
                            ],
                          }),
                          u.jsx(IconTile, {
                            label: "Email address",
                            id: "email",
                            name: "email",
                            type: "email",
                            required: !0,
                          }),
                          u.jsx(IconTile, {
                            label:
                              "What are you building, or what needs connecting?",
                            id: "message",
                            name: "message",
                            as: "textarea",
                            rows: 4,
                            required: !0,
                          }),
                          u.jsx(Button, {
                            type: "submit",
                            variant: "primary",
                            size: "lg",
                            fullWidth: !0,
                            icon: Icon.ArrowRight,
                            children: "Send message",
                          }),
                        ],
                      }),
              }),
            }),
          ],
        }),
      }),
    ],
  });
}

export { Contact };

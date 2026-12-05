import React from "react";
import * as u from "react/jsx-runtime";
import { asset, container } from "../layout";
import { NAV } from "../content";
import { Button } from "../../design/ui";
import { Icon } from "../../design/icons";

function Header({ scrolled: v, onNav: z }) {
  const [M, r] = React.useState(!1);
  return u.jsxs("header", {
    style: {
      position: "fixed",
      top: 0,
      width: "100%",
      zIndex: 50,
      background: v ? "rgba(8,8,8,0.8)" : "transparent",
      backdropFilter: v ? "blur(16px)" : "none",
      borderBottom: `1px solid ${v ? "rgba(58,58,58,0.5)" : "transparent"}`,
      transition: "all var(--dur-base) var(--ease-out)",
    },
    children: [
      u.jsxs("div", {
        style: {
          ...container,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: v ? 76 : "var(--header-h)",
          transition: "height var(--dur-base) var(--ease-out)",
        },
        children: [
          u.jsx("a", {
            href: "#home",
            onClick: z,
            style: {
              display: "inline-flex",
            },
            children: u.jsx("img", {
              src: asset("assets/corevia-logo.svg"),
              alt: "Corevia Network",
              style: {
                height: 38,
                width: "auto",
                filter: "brightness(0) invert(1)",
              },
            }),
          }),
          u.jsx("nav", {
            className: "cv-desktop-nav",
            style: {
              display: "flex",
              gap: 34,
            },
            children: NAV.map((N) =>
              u.jsxs(
                "a",
                {
                  href: N.href,
                  onClick: z,
                  className: "cv-navlink",
                  style: {
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--text-secondary)",
                    position: "relative",
                    paddingBottom: 4,
                  },
                  children: [
                    N.name,
                    u.jsx("span", {
                      className: "cv-underline",
                    }),
                  ],
                },
                N.name,
              ),
            ),
          }),
          u.jsx("div", {
            className: "cv-desktop-nav",
            children: u.jsx(Button, {
              variant: "secondary",
              size: "sm",
              href: "#contact",
              onClick: z,
              children: "Start a project",
            }),
          }),
          u.jsx("button", {
            className: "cv-mobile-btn",
            onClick: () => r(!M),
            "aria-label": "Menu",
            "aria-expanded": M,
            style: {
              display: "none",
              background: "none",
              border: "none",
              color: "var(--text-secondary)",
              cursor: "pointer",
            },
            children: M ? u.jsx(Icon.X, {}) : u.jsx(Icon.Menu, {}),
          }),
        ],
      }),
      M &&
        u.jsx("div", {
          style: {
            background: "var(--black-800)",
            borderBottom: "1px solid var(--border-default)",
            padding: "8px 16px 16px",
          },
          children: NAV.map((N) =>
            u.jsx(
              "a",
              {
                href: N.href,
                onClick: (_) => {
                  (z(_), r(!1));
                },
                style: {
                  display: "block",
                  padding: 12,
                  borderRadius: 8,
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                },
                children: N.name,
              },
              N.name,
            ),
          ),
        }),
    ],
  });
}

export { Header };

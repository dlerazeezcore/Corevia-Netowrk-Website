import React from "react";
import * as u from "react/jsx-runtime";
import { asset } from "./layout";
import { Icon } from "../design/icons";

function BrowserFrame({
  src: v,
  shot: z,
  url: M,
  designW: r = 1280,
  designH: N = 820,
  accent: _ = !1,
  style: O = {},
}) {
  const w = React.useRef(null),
    [b, S] = React.useState(0.4);
  return (
    React.useEffect(() => {
      const G = () => {
        w.current && S(w.current.clientWidth / r);
      };
      G();
      let H;
      return (
        window.ResizeObserver &&
          w.current &&
          ((H = new ResizeObserver(G)), H.observe(w.current)),
        window.addEventListener("resize", G),
        () => {
          (H && H.disconnect(), window.removeEventListener("resize", G));
        }
      );
    }, [r]),
    u.jsxs("div", {
      style: {
        borderRadius: 14,
        overflow: "hidden",
        background: "var(--surface-card)",
        border: `1px solid ${_ ? "var(--lime-30)" : "var(--border-strong)"}`,
        boxShadow: _
          ? "0 30px 70px -30px rgba(0,0,0,0.8), var(--glow-soft)"
          : "0 30px 70px -30px rgba(0,0,0,0.8)",
        ...O,
      },
      children: [
        u.jsxs("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10,
            height: 42,
            padding: "0 16px",
            borderBottom: "1px solid var(--border-default)",
            background: "var(--surface-panel)",
          },
          children: [
            u.jsx("span", {
              style: {
                display: "flex",
                gap: 7,
              },
              children: [0, 1, 2].map((G) =>
                u.jsx(
                  "span",
                  {
                    style: {
                      width: 11,
                      height: 11,
                      borderRadius: "50%",
                      background: "#3A3A3A",
                    },
                  },
                  G,
                ),
              ),
            }),
            u.jsx("span", {
              style: {
                flex: 1,
                maxWidth: 320,
                margin: "0 auto",
                textAlign: "center",
                background: "var(--bg-page)",
                borderRadius: 999,
                padding: "5px 14px",
                fontSize: 12,
                color: "var(--text-muted)",
                fontFamily: "var(--font-body)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              },
              children: M,
            }),
            u.jsx("span", {
              style: {
                width: 44,
              },
            }),
          ],
        }),
        u.jsx("div", {
          ref: w,
          style: {
            position: "relative",
            width: "100%",
            height: N * b,
            overflow: "hidden",
            background: "var(--bg-page)",
          },
          children: z
            ? u.jsx("img", {
                src: z,
                alt: M,
                style: {
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  display: "block",
                },
              })
            : u.jsx("iframe", {
                src: v,
                title: M,
                loading: "lazy",
                scrolling: "no",
                style: {
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: r,
                  height: N,
                  border: "none",
                  transform: `scale(${b})`,
                  transformOrigin: "top left",
                },
              }),
        }),
      ],
    })
  );
}
function StoreButton({ top: v, big: z, href: M }) {
  const [r, N] = React.useState(!1);
  return u.jsx("a", {
    href: M,
    target: "_blank",
    rel: "noopener noreferrer",
    onMouseEnter: () => N(!0),
    onMouseLeave: () => N(!1),
    style: {
      display: "flex",
      alignItems: "center",
      padding: "10px 18px",
      borderRadius: 12,
      border: `1px solid ${r ? "var(--accent)" : "var(--border-strong)"}`,
      background: "transparent",
      color: "#fff",
      transition: "all var(--dur-base)",
    },
    children: u.jsxs("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        lineHeight: 1.15,
      },
      children: [
        u.jsx("span", {
          style: {
            fontSize: 9,
            textTransform: "uppercase",
            fontWeight: 700,
            color: "var(--text-faint)",
            letterSpacing: ".06em",
          },
          children: v,
        }),
        u.jsx("span", {
          style: {
            fontSize: 14,
            fontWeight: 700,
          },
          children: z,
        }),
      ],
    }),
  });
}
export { BrowserFrame, StoreButton };

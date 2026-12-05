import React from "react";
import * as u from "react/jsx-runtime";
import { prefersReducedMotion } from "./motion";
import { asset } from "./layout";
import { Icon } from "../design/icons";

function NetworkCanvas({ height: v = 460, style: z = {}, labels: M = !0 }) {
  const r = React.useRef(null),
    N = React.useRef(null),
    _ = React.useRef({
      x: -999,
      y: -999,
      on: !1,
    });
  return (
    React.useEffect(() => {
      const O = r.current,
        w = N.current;
      if (!O || !w) return;
      const b = w.getContext("2d");
      let S = 0,
        G = 0,
        H = 0;
      const Z = Math.min(window.devicePixelRatio || 1, 2);
      let se = [],
        ie = [],
        pe;
      const Ve = [
          {
            rx: 0.26,
            ry: 0.3,
            label: "Products",
          },
          {
            rx: 0.74,
            ry: 0.24,
            label: "Systems",
          },
          {
            rx: 0.52,
            ry: 0.74,
            label: "AI",
          },
        ],
        Ae = () => {
          const X = O.getBoundingClientRect();
          ((S = X.width),
            (G = X.height || v),
            (w.width = S * Z),
            (w.height = G * Z),
            (w.style.width = S + "px"),
            (w.style.height = G + "px"),
            b.setTransform(Z, 0, 0, Z, 0, 0),
            (ie = Ve.map((Ge) => ({
              x: Ge.rx * S,
              y: Ge.ry * G,
              r: 5,
              base: 5,
              label: Ge.label,
            }))));
          const je = Math.max(18, Math.min(34, Math.round(S / 26)));
          se = Array.from(
            {
              length: je,
            },
            () => ({
              x: Math.random() * S,
              y: Math.random() * G,
              vx: (Math.random() - 0.5) * 0.22,
              vy: (Math.random() - 0.5) * 0.22,
              r: Math.random() * 1.6 + 1,
            }),
          );
        },
        Ne = (X) => `rgba(216,255,68,${X})`,
        be = (X) => {
          (b.clearRect(0, 0, S, G), (H += 0.016));
          const je = _.current.x,
            Ge = _.current.y,
            Rl = _.current.on;
          X &&
            se.forEach((Y) => {
              if (
                ((Y.x += Y.vx),
                (Y.y += Y.vy),
                (Y.x < 0 || Y.x > S) && (Y.vx *= -1),
                (Y.y < 0 || Y.y > G) && (Y.vy *= -1),
                Rl)
              ) {
                const te = Y.x - je,
                  ze = Y.y - Ge,
                  Me = Math.hypot(te, ze);
                Me < 120 &&
                  Me > 0.1 &&
                  ((Y.x += (te / Me) * 0.5), (Y.y += (ze / Me) * 0.5));
              }
            });
          for (let Y = 0; Y < se.length; Y++)
            for (let te = Y + 1; te < se.length; te++) {
              const ze = se[Y],
                Me = se[te],
                Ke = Math.hypot(ze.x - Me.x, ze.y - Me.y);
              Ke < 116 &&
                ((b.strokeStyle = Ne(0.12 * (1 - Ke / 116))),
                (b.lineWidth = 1),
                b.beginPath(),
                b.moveTo(ze.x, ze.y),
                b.lineTo(Me.x, Me.y),
                b.stroke());
            }
          (se.forEach((Y) => {
            let te = null,
              ze = 1e9;
            (ie.forEach((Me) => {
              const Ke = Math.hypot(Y.x - Me.x, Y.y - Me.y);
              Ke < ze && ((ze = Ke), (te = Me));
            }),
              te &&
                ze < 240 &&
                ((b.strokeStyle = Ne(0.14 * (1 - ze / 240))),
                (b.lineWidth = 1),
                b.beginPath(),
                b.moveTo(Y.x, Y.y),
                b.lineTo(te.x, te.y),
                b.stroke()));
          }),
            (b.strokeStyle = Ne(0.22)),
            (b.lineWidth = 1.4),
            b.beginPath(),
            b.moveTo(ie[0].x, ie[0].y),
            b.lineTo(ie[1].x, ie[1].y),
            b.lineTo(ie[2].x, ie[2].y),
            b.lineTo(ie[0].x, ie[0].y),
            b.stroke(),
            Rl &&
              se.forEach((Y) => {
                const te = Math.hypot(Y.x - je, Y.y - Ge);
                te < 150 &&
                  ((b.strokeStyle = Ne(0.5 * (1 - te / 150))),
                  (b.lineWidth = 1),
                  b.beginPath(),
                  b.moveTo(Y.x, Y.y),
                  b.lineTo(je, Ge),
                  b.stroke());
              }),
            se.forEach((Y) => {
              const te = Rl && Math.hypot(Y.x - je, Y.y - Ge) < 150;
              ((b.fillStyle = Ne(te ? 0.95 : 0.6)),
                b.beginPath(),
                b.arc(Y.x, Y.y, Y.r, 0, 7),
                b.fill());
            }),
            ie.forEach((Y, te) => {
              const ze = X ? Math.sin(H * 1.4 + te * 2) * 0.5 + 0.5 : 0.6;
              ((b.fillStyle = Ne(0.18 + ze * 0.12)),
                b.beginPath(),
                b.arc(Y.x, Y.y, 14 + ze * 7, 0, 7),
                b.fill(),
                (b.fillStyle = "#D8FF44"),
                b.beginPath(),
                b.arc(Y.x, Y.y, Y.base, 0, 7),
                b.fill(),
                (b.strokeStyle = Ne(0.55)),
                (b.lineWidth = 1.4),
                b.beginPath(),
                b.arc(Y.x, Y.y, 9 + ze * 3, 0, 7),
                b.stroke());
            }));
        };
      if ((Ae(), prefersReducedMotion())) be(!1);
      else {
        const X = () => {
          (be(!0), (pe = requestAnimationFrame(X)));
        };
        X();
      }
      let Ee;
      window.ResizeObserver &&
        ((Ee = new ResizeObserver(() => {
          (Ae(), prefersReducedMotion() && be(!1));
        })),
        Ee.observe(O));
      const Qe = (X) => {
          const je = w.getBoundingClientRect();
          _.current = {
            x: X.clientX - je.left,
            y: X.clientY - je.top,
            on: !0,
          };
        },
        Ue = () => {
          _.current.on = !1;
        };
      return (
        w.addEventListener("pointermove", Qe),
        w.addEventListener("pointerleave", Ue),
        () => {
          (pe && cancelAnimationFrame(pe),
            Ee && Ee.disconnect(),
            w.removeEventListener("pointermove", Qe),
            w.removeEventListener("pointerleave", Ue));
        }
      );
    }, [v]),
    u.jsxs("div", {
      ref: r,
      className: "cv-net-stage",
      style: {
        position: "relative",
        width: "100%",
        height: v,
        ...z,
      },
      children: [
        u.jsx("canvas", {
          ref: N,
          style: {
            display: "block",
            width: "100%",
            height: "100%",
          },
        }),
        M &&
          u.jsxs(u.Fragment, {
            children: [
              u.jsx("span", {
                className: "cv-net-chip",
                style: {
                  left: "26%",
                  top: "30%",
                },
                children: "Products",
              }),
              u.jsx("span", {
                className: "cv-net-chip",
                style: {
                  left: "74%",
                  top: "24%",
                },
                children: "Systems",
              }),
              u.jsx("span", {
                className: "cv-net-chip",
                style: {
                  left: "52%",
                  top: "74%",
                },
                children: "AI",
              }),
            ],
          }),
      ],
    })
  );
}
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
function HeroStage() {
  return u.jsxs("div", {
    className: "cv4-stage",
    children: [
      u.jsx(NetworkCanvas, {
        height: "100%",
        labels: !1,
        style: {
          position: "absolute",
          inset: 0,
          opacity: 0.5,
        },
      }),
      u.jsxs("div", {
        className: "cv4-stage-browser",
        children: [
          u.jsxs("div", {
            className: "cv4-stage-bar",
            children: [
              u.jsxs("span", {
                children: [u.jsx("i", {}), u.jsx("i", {}), u.jsx("i", {})],
              }),
              u.jsx("em", {
                children: "Reservation platform · live fares",
              }),
            ],
          }),
          u.jsx("img", {
            src: asset("work/laveen/wings-fares.webp"),
            width: "2160",
            height: "1350",
            alt: "A reservation platform showing live fares, set up by Corevia for Laveen",
          }),
        ],
      }),
      u.jsx("div", {
        className: "cv4-stage-phone",
        children: u.jsx("img", {
          src: asset("work/laveen/wings-m-search.webp"),
          width: "780",
          height: "1688",
          alt: "The same platform on a phone",
        }),
      }),
      u.jsxs("div", {
        className: "cv4-float cv4-float-a",
        children: [
          u.jsx("span", {
            className: "cv4-float-ic",
            children: u.jsx(Icon.Sparkles, {
              size: 16,
            }),
          }),
          u.jsxs("span", {
            children: [
              u.jsx("b", {
                children: "AI assistant connected",
              }),
              u.jsx("em", {
                children: "Claude · ChatGPT · via MCP",
              }),
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        className: "cv4-float cv4-float-b",
        children: [
          u.jsx("span", {
            className: "cv4-float-ic is-ok",
            children: u.jsx(Icon.Check, {
              size: 16,
              strokeWidth: 2.6,
            }),
          }),
          u.jsxs("span", {
            children: [
              u.jsx("b", {
                children: "Posted to the books",
              }),
              u.jsx("em", {
                children: "No manual entry",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export { NetworkCanvas, BrowserFrame, StoreButton, HeroStage };

import React from "react";
import * as u from "react/jsx-runtime";

function Button({
  children: v,
  variant: z = "primary",
  size: M = "md",
  icon: r,
  iconPosition: N = "right",
  fullWidth: _ = !1,
  disabled: O = !1,
  href: w,
  onClick: b,
  type: S = "button",
  style: G = {},
  ...H
}) {
  const [Z, se] = React.useState(!1),
    [ie, pe] = React.useState(!1),
    Ve = {
      sm: {
        padding: "0.625rem 1.25rem",
        fontSize: "0.875rem",
        gap: "0.4rem",
        icon: 16,
      },
      md: {
        padding: "0.875rem 1.75rem",
        fontSize: "1rem",
        gap: "0.5rem",
        icon: 18,
      },
      lg: {
        padding: "1rem 2rem",
        fontSize: "1.125rem",
        gap: "0.5rem",
        icon: 20,
      },
    },
    Ae = Ve[M] || Ve.md,
    Ne = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: Ae.gap,
      padding: Ae.padding,
      fontSize: Ae.fontSize,
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-bold)",
      borderRadius: "var(--radius-pill)",
      cursor: O ? "not-allowed" : "pointer",
      opacity: O ? 0.6 : 1,
      width: _ ? "100%" : "auto",
      border: "2px solid transparent",
      transition: "all var(--dur-base) var(--ease-out)",
      transform:
        ie && !O ? "scale(0.96)" : Z && !O ? "translateY(-1px)" : "none",
      textDecoration: "none",
      whiteSpace: "nowrap",
      ...G,
    },
    be = {
      primary: {
        background: Z && !O ? "var(--accent-hover)" : "var(--accent)",
        color: "var(--text-on-accent)",
        boxShadow: Z && !O ? "var(--glow-strong)" : "var(--glow-soft)",
      },
      secondary: {
        background: "transparent",
        color: Z && !O ? "var(--accent)" : "var(--text-primary)",
        borderColor: Z && !O ? "var(--accent)" : "var(--border-strong)",
      },
      ghost: {
        background: Z && !O ? "var(--lime-10)" : "transparent",
        color: "var(--accent)",
        borderColor: "transparent",
      },
    },
    Ee = {
      ...Ne,
      ...(be[z] || be.primary),
    },
    Qe = Ae.icon,
    Ue = u.jsxs(u.Fragment, {
      children: [
        r &&
          N === "left" &&
          u.jsx(r, {
            size: Qe,
            strokeWidth: 2,
          }),
        v,
        r &&
          N === "right" &&
          u.jsx(r, {
            size: Qe,
            strokeWidth: 2,
          }),
      ],
    }),
    X = {
      onMouseEnter: () => se(!0),
      onMouseLeave: () => {
        (se(!1), pe(!1));
      },
      onMouseDown: () => pe(!0),
      onMouseUp: () => pe(!1),
      onClick: O ? void 0 : b,
    };
  return w && !O
    ? u.jsx("a", {
        href: w,
        style: Ee,
        ...X,
        ...H,
        children: Ue,
      })
    : u.jsx("button", {
        type: S,
        disabled: O,
        style: Ee,
        ...X,
        ...H,
        children: Ue,
      });
}
function Eyebrow({ children: v, centered: z = !1, style: M = {}, ...r }) {
  const N = () =>
    u.jsx("span", {
      style: {
        display: "block",
        width: "2rem",
        height: "0.25rem",
        background: "var(--accent)",
        flexShrink: 0,
      },
    });
  return u.jsxs("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: z ? "center" : "flex-start",
      gap: "1rem",
      ...M,
    },
    ...r,
    children: [
      u.jsx(N, {}),
      u.jsx("span", {
        style: {
          color: "var(--accent)",
          fontFamily: "var(--font-body)",
          fontWeight: "var(--fw-semibold)",
          fontSize: "var(--text-sm)",
          letterSpacing: "var(--tracking-wider)",
          textTransform: "uppercase",
        },
        children: v,
      }),
      z && u.jsx(N, {}),
    ],
  });
}
function Badge({
  children: v,
  variant: z = "lime",
  size: M = "md",
  style: r = {},
  ...N
}) {
  const _ = {
      sm: {
        padding: "0.2rem 0.55rem",
        fontSize: "0.7rem",
      },
      md: {
        padding: "0.3rem 0.7rem",
        fontSize: "0.78rem",
      },
    },
    O = _[M] || _.md,
    w = {
      lime: {
        background: "var(--lime-10)",
        color: "var(--accent)",
        border: "1px solid var(--lime-30)",
      },
      solid: {
        background: "var(--accent)",
        color: "var(--text-on-accent)",
        border: "1px solid var(--accent)",
      },
      outline: {
        background: "transparent",
        color: "var(--text-secondary)",
        border: "1px solid var(--border-strong)",
      },
      muted: {
        background: "var(--surface-nested)",
        color: "var(--text-muted)",
        border: "1px solid var(--border-default)",
      },
    };
  return u.jsx("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.35rem",
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-semibold)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      borderRadius: "var(--radius-pill)",
      lineHeight: 1,
      ...O,
      ...(w[z] || w.lime),
      ...r,
    },
    ...N,
    children: v,
  });
}
function IconTile({
  label: v,
  id: z,
  as: M = "input",
  type: r = "text",
  rows: N = 4,
  required: _ = !1,
  placeholder: O,
  style: w = {},
  ...b
}) {
  const [S, G] = React.useState(!1),
    H = {
      width: "100%",
      background: "var(--surface-input)",
      border: `1px solid ${S ? "var(--accent)" : "var(--border-strong)"}`,
      borderRadius: "var(--radius-md)",
      padding: "0.875rem 1rem",
      color: "var(--text-primary)",
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-base)",
      outline: "none",
      boxShadow: S ? "var(--ring)" : "none",
      transition: "all var(--dur-base) var(--ease-out)",
      resize: M === "textarea" ? "vertical" : void 0,
    },
    Z = M;
  return u.jsxs("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      ...w,
    },
    children: [
      v &&
        u.jsx("label", {
          htmlFor: z,
          style: {
            fontSize: "var(--text-sm)",
            fontWeight: "var(--fw-medium)",
            color: "var(--text-muted)",
          },
          children: v,
        }),
      u.jsx(Z, {
        id: z,
        type: M === "input" ? r : void 0,
        rows: M === "textarea" ? N : void 0,
        required: _,
        placeholder: O,
        onFocus: () => G(!0),
        onBlur: () => G(!1),
        style: H,
        ...b,
      }),
    ],
  });
}

export { Button, Eyebrow, Badge, IconTile };

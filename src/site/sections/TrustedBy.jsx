import * as u from "react/jsx-runtime";
import { trustedByNames } from "../../data/clients";
import { container, headingFont } from "../layout";

function TrustedBy() {
  return u.jsx("div", {
    style: {
      borderBlock: "1px solid rgba(58,58,58,0.4)",
      padding: "24px 0",
      background: "var(--black-800)",
    },
    children: u.jsxs("div", {
      style: {
        ...container,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px 38px",
      },
      children: [
        u.jsx("span", {
          style: {
            ...headingFont,
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
            fontWeight: 600,
          },
          children: "Trusted by",
        }),
        trustedByNames().map((v) =>
          u.jsxs(
            "span",
            {
              style: {
                ...headingFont,
                fontWeight: 600,
                fontSize: 17,
                color: "var(--text-secondary)",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
              },
              children: [
                u.jsx("span", {
                  style: {
                    width: 4,
                    height: 4,
                    borderRadius: 999,
                    background: "var(--lime-30)",
                  },
                }),
                v,
              ],
            },
            v,
          ),
        ),
      ],
    }),
  });
}

export { TrustedBy };

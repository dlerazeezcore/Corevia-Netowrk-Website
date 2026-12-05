import * as u from "react/jsx-runtime";
import { container, headingFont } from "../layout";
import { Eyebrow } from "../../design/ui";

function WorkIntro() {
  return u.jsx("div", {
    style: {
      ...container,
    },
    children: u.jsxs("div", {
      "data-reveal": !0,
      className: "cv-reveal",
      style: {
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 24,
        paddingTop: 12,
      },
      children: [
        u.jsxs("div", {
          children: [
            u.jsx(Eyebrow, {
              children: "Selected work",
            }),
            u.jsx("h2", {
              style: {
                ...headingFont,
                fontWeight: 700,
                fontSize: "clamp(2.1rem,3.8vw,3.2rem)",
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                margin: "18px 0 0",
              },
              children: "Work that runs real businesses.",
            }),
          ],
        }),
        u.jsx("p", {
          style: {
            color: "var(--text-muted)",
            fontSize: 16.5,
            lineHeight: 1.65,
            maxWidth: 400,
            margin: 0,
          },
          children:
            "Aviation, travel and real estate. Different industries, the same brief: design it properly, build it to last, and connect everything.",
        }),
      ],
    }),
  });
}

export { WorkIntro };

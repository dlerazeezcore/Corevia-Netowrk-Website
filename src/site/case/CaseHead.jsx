import * as u from "react/jsx-runtime";
import { headingFont } from "../layout";
import { Badge } from "../../design/ui";

function CaseHead({ n: v, name: z, tag: M }) {
  return u.jsxs("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      marginBottom: 26,
      flexWrap: "wrap",
    },
    children: [
      u.jsx("span", {
        style: {
          ...headingFont,
          fontWeight: 700,
          fontSize: 15,
          color: "var(--accent)",
        },
        children: v,
      }),
      u.jsx("span", {
        style: {
          width: 28,
          height: 1,
          background: "var(--border-strong)",
        },
      }),
      u.jsx("span", {
        style: {
          ...headingFont,
          fontWeight: 600,
          fontSize: 15,
          color: "#fff",
        },
        children: z,
      }),
      u.jsx(Badge, {
        variant: "lime",
        children: M,
      }),
    ],
  });
}

export { CaseHead };

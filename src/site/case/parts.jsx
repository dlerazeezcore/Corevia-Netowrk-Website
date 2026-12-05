import * as u from "react/jsx-runtime";
import { Icon } from "../../design/icons";

function CheckList({ items: v }) {
  return u.jsx("ul", {
    className: "lv-points",
    children: v.map((z) =>
      u.jsxs(
        "li",
        {
          children: [
            u.jsx(Icon.Check, {
              size: 15,
              strokeWidth: 2.4,
            }),
            u.jsx("span", {
              children: z,
            }),
          ],
        },
        z,
      ),
    ),
  });
}
function CardHead({ n: v, icon: z, title: M }) {
  return u.jsxs("div", {
    className: "lv-card-head",
    children: [
      u.jsx("span", {
        className: "lv-card-ic",
        children: u.jsx(z, {
          size: 20,
        }),
      }),
      u.jsx("h4", {
        children: M,
      }),
      u.jsx("span", {
        className: "lv-card-n",
        children: v,
      }),
    ],
  });
}

export { CheckList, CardHead };

import React from "react";
import * as u from "react/jsx-runtime";
import { useReveal } from "./motion";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { TrustedBy } from "./sections/TrustedBy";
import { WhyCorevia } from "./sections/WhyCorevia";
import { WorkIntro } from "./sections/WorkIntro";
import { ClientCases } from "./clients";
import { Capabilities } from "./sections/Capabilities";
import { Approach } from "./sections/Approach";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Icon } from "../design/icons";

function Site() {
  const [v, z] = React.useState(!1),
    [M, r] = React.useState(!1),
    N = React.useRef(null);
  (useReveal(),
    React.useEffect(() => {
      const O = () => {
        (z(window.scrollY > 40), r(window.scrollY > 600));
        const w = document.documentElement.scrollHeight - window.innerHeight;
        N.current &&
          (N.current.style.transform = `scaleX(${w > 0 ? Math.min(1, window.scrollY / w) : 0})`);
      };
      return (
        O(),
        window.addEventListener("scroll", O, {
          passive: !0,
        }),
        () => window.removeEventListener("scroll", O)
      );
    }, []));
  const _ = (O) => {
    const w = O.currentTarget.getAttribute("href");
    if (w && w.startsWith("#")) {
      O.preventDefault();
      const b = document.getElementById(w.slice(1));
      b &&
        window.scrollTo({
          top: b.getBoundingClientRect().top + window.scrollY - 80,
          behavior: "smooth",
        });
    }
  };
  return u.jsxs("div", {
    children: [
      u.jsx("div", {
        ref: N,
        className: "cv4-progress",
        "aria-hidden": "true",
      }),
      u.jsx(Header, {
        scrolled: v,
        onNav: _,
      }),
      u.jsx(Hero, {
        onNav: _,
      }),
      u.jsx(TrustedBy, {}),
      u.jsx(WhyCorevia, {}),
      u.jsx("div", {
        id: "work",
        children: u.jsx(WorkIntro, {}),
      }),
      u.jsx(ClientCases, {}),
      u.jsx(Capabilities, {}),
      u.jsx(Approach, {}),
      u.jsx(Contact, {}),
      u.jsx(Footer, {
        onNav: _,
      }),
      M &&
        u.jsx("button", {
          onClick: () =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            }),
          "aria-label": "Scroll to top",
          style: {
            position: "fixed",
            bottom: 30,
            right: 30,
            zIndex: 50,
            padding: 12,
            borderRadius: 9999,
            background: "var(--accent)",
            color: "#0A0A0A",
            border: "none",
            cursor: "pointer",
            boxShadow: "var(--glow-md)",
          },
          children: u.jsx(Icon.ChevronUp, {}),
        }),
    ],
  });
}
function App() {
  return u.jsx(Site, {});
}

export { Site, App };

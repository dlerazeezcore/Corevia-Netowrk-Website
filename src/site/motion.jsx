import React from "react";
import * as u from "react/jsx-runtime";

const prefersReducedMotion = () =>
  typeof window < "u" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function useReveal() {
  React.useEffect(() => {
    const v = Array.from(document.querySelectorAll("[data-reveal]"));
    if (prefersReducedMotion()) {
      v.forEach((_) => _.setAttribute("data-in", ""));
      return;
    }
    let z;
    const M = () => {
        const _ = window.innerHeight;
        (v.forEach((O) => {
          O.getBoundingClientRect().top < _ - 70 &&
            O.setAttribute("data-in", "");
        }),
          (z = null));
      },
      r = () => {
        z || (z = requestAnimationFrame(M));
      };
    (M(),
      window.addEventListener("scroll", r, {
        passive: !0,
      }),
      window.addEventListener("resize", r, {
        passive: !0,
      }));
    const N = setTimeout(
      () => v.forEach((_) => _.setAttribute("data-in", "")),
      1600,
    );
    return () => {
      (window.removeEventListener("scroll", r),
        window.removeEventListener("resize", r),
        clearTimeout(N),
        z && cancelAnimationFrame(z));
    };
  }, []);
}
export { useReveal };

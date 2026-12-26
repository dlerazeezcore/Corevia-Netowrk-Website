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
function usePointerGlow(v) {
  React.useEffect(() => {
    const z = v.current;
    if (!z || prefersReducedMotion()) return;
    const M = (r) => {
      const N = z.getBoundingClientRect();
      (z.style.setProperty(
        "--mx",
        ((r.clientX - N.left) / N.width) * 100 + "%",
      ),
        z.style.setProperty(
          "--my",
          ((r.clientY - N.top) / N.height) * 100 + "%",
        ));
    };
    return (
      z.addEventListener("pointermove", M),
      () => z.removeEventListener("pointermove", M)
    );
  }, [v]);
}
function CountUp({
  to: v,
  prefix: z = "",
  suffix: M = "",
  dur: r = 1600,
  decimals: N = 0,
  style: _,
}) {
  const O = React.useRef(null),
    [w, b] = React.useState(0),
    S = React.useRef(!1);
  React.useEffect(() => {
    const H = O.current;
    if (!H) return;
    if (prefersReducedMotion()) {
      (b(v), (S.current = !0));
      return;
    }
    let Z;
    const se = () => {
        if (S.current) return;
        const Ve = H.getBoundingClientRect();
        if (Ve.top < window.innerHeight - 40 && Ve.bottom > 0) {
          S.current = !0;
          const Ae = performance.now(),
            Ne = (be) => {
              const Ee = Math.min(1, Math.max(0, (be - Ae) / r)),
                Qe = 1 - Math.pow(1 - Ee, 3);
              (b(v * Qe), Ee < 1 ? requestAnimationFrame(Ne) : b(v));
            };
          requestAnimationFrame(Ne);
        }
      },
      ie = () => {
        Z ||
          (Z = requestAnimationFrame(() => {
            ((Z = null), se());
          }));
      };
    (se(),
      window.addEventListener("scroll", ie, {
        passive: !0,
      }));
    const pe = setTimeout(() => {
      S.current || ((S.current = !0), b(v));
    }, 2200);
    return () => {
      (window.removeEventListener("scroll", ie),
        clearTimeout(pe),
        Z && cancelAnimationFrame(Z));
    };
  }, [v, r]);
  const G = N ? w.toFixed(N) : Math.round(w).toLocaleString();
  return u.jsxs("span", {
    ref: O,
    style: _,
    children: [z, G, M],
  });
}

export { prefersReducedMotion, useReveal, usePointerGlow, CountUp };

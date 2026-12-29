import React from "react";
import { asset } from "../layout";
import { NAV } from "../content";
import { Icon } from "../../design/icons";

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [solid, setSolid] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`hd${solid || open ? " is-solid" : ""}`}>
      <div className="wrap hd-row">
        <a href="#home" onClick={() => setOpen(false)}>
          <img src={asset("assets/corevia-logo.svg")} alt="Corevia Network" />
        </a>
        <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.name}
            </a>
          ))}
        </nav>
        <button
          className="hd-menu"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <Icon.X /> : <Icon.Menu />}
        </button>
      </div>
    </header>
  );
}

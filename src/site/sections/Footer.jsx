import { clientSites } from "../../data/clients";
import { asset } from "../layout";

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-row">
        <img src={asset("assets/corevia-logo.svg")} alt="Corevia Network" />
        <nav aria-label="Client sites">
          {clientSites().map(([label, url]) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} Corevia Network</p>
      </div>
    </footer>
  );
}

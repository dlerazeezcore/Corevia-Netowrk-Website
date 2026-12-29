import { CAPABILITIES, PROCESS } from "../content";

export function Capabilities() {
  return (
    <section id="capabilities" className="band">
      <div className="wrap">
        <h2>Six disciplines. One team.</h2>
        <dl className="caps">
          {CAPABILITIES.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="band band-deep">
      <div className="wrap">
        <h2>Built properly, connected completely.</h2>
        <ol className="steps">
          {PROCESS.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

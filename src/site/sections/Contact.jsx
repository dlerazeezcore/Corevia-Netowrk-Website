import React from "react";
import { EMAIL } from "../content";

const Field = ({ label, id, as: Tag = "input", ...rest }) => (
  <label className={`fd fd-${id}`} htmlFor={id}>
    {label}
    <Tag id={id} name={id} {...rest} />
  </label>
);

export function Contact() {
  const [sent, setSent] = React.useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k) => (f.get(k) || "").toString().trim();
    const from = [get("name"), get("company"), get("email")].filter(Boolean);
    const subject = `Project enquiry from ${get("name")}${get("company") ? ` (${get("company")})` : ""}`;
    const body = `${get("message")}\n\n${from.join("\n")}`;
    setSent(true);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section id="contact" className="band">
      <div className="wrap ct">
        <div>
          <h2>Tell us what your business runs on today.</h2>
          <p>
            Send a few lines. The people who would do the work will reply with
            how they would approach it.
          </p>
          <a className="ct-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        {sent ? (
          <div className="ct-sent" role="status">
            <h3>One step left</h3>
            <p>
              Your email app should open with the message ready. Press send
              there. If it does not open, write to us at {EMAIL}.
            </p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <Field label="Full name" id="name" autoComplete="name" required />
            <Field label="Company" id="company" autoComplete="organization" />
            <Field label="Email address" id="email" type="email" autoComplete="email" required />
            <Field
              label="What are you building, or what needs connecting?"
              id="message"
              as="textarea"
              rows={3}
              required
            />
            <button className="btn" type="submit">
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

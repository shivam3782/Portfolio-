import { useSyncExternalStore, useState, useRef } from "react";
import { useContent } from "../../lib/content";
import { contentRequest } from "../../lib/api";
import { validateContact } from "../../lib/contact";
import { Arrow } from "../../folio/Marks";
const fields = [
  ["name", "Your name", 100],
  ["email", "Email address", 254],
  ["message", "What’s on your mind?", 5000],
];
// The hostname is fixed for the lifetime of a document and unknown at prerender.
const subscribe = () => () => {};
const isReadOnlyPreview = () =>
  !import.meta.env.VITE_API_URL &&
  window.location.hostname.endsWith(".vercel.app");
export default function Contact() {
  const { profile } = useContent();
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const readOnly = useSyncExternalStore(
    subscribe,
    isReadOnlyPreview,
    () => false,
  );
  const form = useRef(null);
  async function send(event) {
    event.preventDefault();
    if (busy || readOnly) return;
    setNotice("");
    const data = Object.fromEntries(
      [...fields.map(([key]) => key), "website"].map((key) => [
        key,
        form.current.elements.namedItem(key).value,
      ]),
    );
    const invalid = validateContact(data);
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      form.current.elements.namedItem(Object.keys(invalid)[0]).focus();
      return;
    }
    setBusy(true);
    try {
      const result = await contentRequest("/contact", {
        method: "POST",
        body: JSON.stringify(data),
      });
      setNotice(result.message || "Message delivered.");
      form.current.reset();
    } catch (error) {
      setErrors(error.fields || {});
      setNotice(
        error.fields
          ? error.message
          : "Couldn’t send your message. Try again or use the email link.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="contact" className="folio-section correspondence">
      <div>
        <h2>
          Let’s <em>talk.</em>
        </h2>
        <a href={"mailto:" + profile.email}>
          {profile.email}
          <Arrow />
        </a>
      </div>
      <form ref={form} noValidate onSubmit={send}>
        {fields.map(([key, title, maxLength]) => {
          const Element = key === "message" ? "textarea" : "input";
          return (
            <div key={key}>
              <label htmlFor={"write-" + key}>{title}</label>
              <Element
                type={
                  key === "message"
                    ? undefined
                    : key === "email"
                      ? "email"
                      : "text"
                }
                id={"write-" + key}
                name={key}
                readOnly={busy || readOnly}
                autoComplete={key === "message" ? "off" : key}
                required
                maxLength={maxLength}
                rows={key === "message" ? 3 : undefined}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? "hint-" + key : undefined}
                onChange={() => {
                  setErrors((prev) => ({ ...prev, [key]: undefined }));
                  setNotice("");
                }}
              />
              {errors[key] && (
                <span id={"hint-" + key} role="alert">
                  {errors[key]}
                </span>
              )}
            </div>
          );
        })}
        <input hidden tabIndex={-1} name="website" autoComplete="off" />
        <button className="ink-link" disabled={busy || readOnly} type="submit">
          {busy ? "Sending…" : "Send message"}
          <Arrow />
        </button>
        <p role="status">
          {readOnly
            ? "This preview is read-only. Use the email link to get in touch."
            : notice}
        </p>
      </form>
    </section>
  );
}

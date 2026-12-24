import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useContent, assetUrl } from "../lib/content";
import { Mark, Arrow } from "../folio/Marks";
import { contentRequest } from "../lib/api";
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(timeFormat.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return <time title="Local time in Mumbai">{time}</time>;
}
export default function Navbar({ onMenu }) {
  const { profile } = useContent();
  const resume = assetUrl(profile.resumeUrl);
  const dialog = useRef(null);
  function close() {
    dialog.current.close();
    onMenu?.(false);
  }
  const links = (
    <>
      <Link to="/#projects" onClick={close}>
        Work
      </Link>
      <Link to="/#about" onClick={close}>
        About
      </Link>
      {resume && (
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            close();
            if (import.meta.env.VITE_ANALYTICS_ENABLED === "true")
              contentRequest("/events/resume", {
                method: "POST",
                keepalive: true,
              }).catch(() => {});
          }}
        >
          Résumé <Arrow />
        </a>
      )}
    </>
  );
  return (
    <header className="mast">
      <Link className="signature" to="/">
        <Mark />
        <span className="visually-hidden">{profile.name} home</span>
        <span>
          {profile.location}
          {/mumbai/i.test(profile.location) && <LocalTime />}
        </span>
      </Link>
      <nav aria-label="Main navigation">{links}</nav>
      <Link className="ink-link" to="/#contact">
        Get in touch <Arrow />
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Menu"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current.showModal();
          onMenu?.(true);
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
          <path d="M2 8h20M2 16h20" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Site navigation"
        onCancel={() => onMenu?.(false)}
      >
        <button onClick={close}>Close ×</button>
        <nav aria-label="Mobile navigation">
          {links}
          <Link to="/#contact" onClick={close}>
            Get in touch
          </Link>
        </nav>
      </dialog>
    </header>
  );
}

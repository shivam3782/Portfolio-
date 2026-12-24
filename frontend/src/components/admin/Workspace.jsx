import { useEffect, useState } from "react";
import "../../index.css";
import "./controls.css";
import useTheme from "../../hooks/useTheme";
import AdminPanel from "../AdminPanel";
import CommandPalette from "../CommandPalette";
export default function Workspace() {
  const [theme, toggle] = useTheme();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <AdminPanel
        theme={theme}
        onTheme={toggle}
        onCommand={() => setOpen(true)}
      />
      {open && (
        <CommandPalette open onClose={() => setOpen(false)} onTheme={toggle} />
      )}
    </>
  );
}

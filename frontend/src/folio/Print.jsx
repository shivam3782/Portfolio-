import { useState } from "react";
import { safeUrl } from "../lib/api";
import { projectOrder } from "../lib/content";
/** Original cover art is decorative. A published screenshot takes priority. */
export default function Print({ project, index = 0, priority = false }) {
  const [broken, setBroken] = useState(null);
  const src = safeUrl(project.imageUrl);
  const ordinal = projectOrder.indexOf(project.name);
  const number = ordinal < 0 ? index % 5 : ordinal;
  return (
    <div className="print">
      {src && broken !== src ? (
        <img
          src={src}
          alt={project.name + " preview"}
          onError={() => setBroken(src)}
          loading={priority ? "eager" : "lazy"}
        />
      ) : (
        <img
          src={"/folio/print-" + number + ".webp"}
          alt=""
          loading={priority ? "eager" : "lazy"}
        />
      )}
    </div>
  );
}

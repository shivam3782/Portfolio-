import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { safeUrl } from "../lib/api";
import { useContent, slugFor, visibleText } from "../lib/content";
import { Arrow } from "../folio/Marks";
import Print from "../folio/Print";
import { Destinations } from "../components/ProjectCard";
import NotFound from "./NotFound";

function ImagePlate({ shot }) {
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);
  if (broken) return null;
  return (
    <figure>
      <button
        aria-label={"Enlarge " + shot.alt}
        onClick={() => ref.current.showModal()}
      >
        <img
          src={shot.url}
          alt={shot.alt}
          onError={() => setBroken(true)}
          loading="lazy"
        />
      </button>
      <figcaption>{shot.alt}</figcaption>
      <dialog
        ref={ref}
        aria-label={shot.alt}
        onClick={() => ref.current.close()}
      >
        <button>Close ×</button>
        <img src={shot.url} alt={shot.alt} loading="lazy" />
      </dialog>
    </figure>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { projects, status } = useContent();
  const index = projects.findIndex((p) => slugFor(p) === slug);
  if (index < 0)
    return status === "loading" ? (
      <p className="lost">Loading project…</p>
    ) : (
      <NotFound />
    );
  const project = projects[index],
    next = projects[(index + 1) % projects.length];
  const fields = {
    problem: "Problem",
    solution: "Approach",
    role: "My role",
    features: "Features",
    architecture: "Architecture",
    challenges: "Challenges",
    learning: "What I learned",
  };
  return (
    <article className="story folio-section">
      <Link className="back" to="/#projects">
        <Arrow angle={225} />
        All work
      </Link>
      <h1>{project.name}</h1>
      <div className="story-grid">
        <Print key={project._id} project={project} index={index} priority />
        <div>
          {visibleText(project.status) && <p>{project.status}</p>}
          {visibleText(project.summary) &&
            project.summary !== project.description && (
              <p className="statement">{project.summary}</p>
            )}
          <p>{project.description}</p>
          <h2>Built with</h2>
          <p>{project.tech.join(", ")}</p>
          <Destinations project={project} />
          {Object.entries(fields).map(
            ([key, title]) =>
              visibleText(project[key]) && (
                <section key={key}>
                  <h2>{title}</h2>
                  <p>{project[key]}</p>
                </section>
              ),
          )}
        </div>
      </div>
      {project.screenshots
        ?.filter((s) => safeUrl(s.url))
        .map((shot) => (
          <ImagePlate key={shot.url} shot={shot} />
        ))}
      {next !== project && (
        <Link className="following" to={"/projects/" + slugFor(next)}>
          Next project{" "}
          <span>
            {next.name} <Arrow />
          </span>
        </Link>
      )}
    </article>
  );
}

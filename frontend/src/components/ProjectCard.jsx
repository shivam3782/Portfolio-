import { Link } from "react-router-dom";
import { slugFor } from "../lib/content";
import { safeUrl } from "../lib/api";
import { projectSummary } from "../lib/projects";
import Print from "../folio/Print";
import { Arrow } from "../folio/Marks";

export function Destinations({ project }) {
  return (
    <div className="destinations">
      {[
        [project.githubUrl, "GitHub"],
        [project.liveUrl, "Live demo"],
      ].map(
        ([url, title]) =>
          safeUrl(url) && (
            <a key={title} href={url} target="_blank" rel="noopener noreferrer">
              {title}
              <Arrow />
            </a>
          ),
      )}
    </div>
  );
}
export default function ProjectCard({ project, index }) {
  return (
    <article className="piece">
      <Link to={"/projects/" + slugFor(project)} aria-label={project.name}>
        <Print project={project} index={index} />
        <div className="piece-title">
          <h3>{project.name}</h3>
          <Arrow />
        </div>
      </Link>
      <p>{projectSummary(project)}</p>
      <div className="byline">
        <span>{project.tech.slice(0, 3).join(" · ")}</span>
        <Destinations project={project} />
      </div>
    </article>
  );
}

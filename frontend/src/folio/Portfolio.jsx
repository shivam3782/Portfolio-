import { Link, Route, Routes } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useContent, assetUrl } from "../lib/content";
import { Arrow, Mark } from "./Marks";
import ProjectCard from "../components/ProjectCard";
import ProjectDetail from "../pages/ProjectDetail";
import Contact from "../components/sections/Contact";
import NotFound from "../pages/NotFound";
import SocialLinks from "../components/SocialLinks";

function Cover() {
  const { profile } = useContent();
  const [first, ...last] = profile.name.trim().split(/\s+/);
  return (
    <section className="cover" id="home" aria-labelledby="name">
      <picture>
        <source
          media="(max-aspect-ratio: 4/5)"
          srcSet="/folio/meadow-tall.webp"
        />
        <img
          width="1672"
          height="941"
          src="/folio/meadow.webp"
          alt=""
          fetchPriority="high"
        />
      </picture>
      <div className="masthead">
        <h1 id="name">
          {first} <em>{last.join(" ")}</em>
        </h1>
        <p>{profile.role}</p>
      </div>
      <div className="foreground">
        {profile.availability && (
          <span className="availability">{profile.availability}</span>
        )}
        <Link to="/#projects">
          Explore work{" "}
          <span>
            <Arrow angle={135} />
          </span>
        </Link>
      </div>
    </section>
  );
}
function Work() {
  const { projects, status, retry } = useContent();
  return (
    <section className="folio-section" id="projects">
      <div className="section-title">
        <h2>
          Selected <em>work</em>
        </h2>
        <span>({String(projects.length).padStart(2, "0")})</span>
      </div>
      {status === "cached" && (
        <p className="saved" role="status">
          Showing saved portfolio content.{" "}
          <button onClick={retry}>Retry live update</button>
        </p>
      )}
      <div className="collection">
        {projects.map((project, index) => (
          <ProjectCard project={project} key={project._id} index={index} />
        ))}
      </div>
    </section>
  );
}
function Profile() {
  const { profile: p } = useContent();
  const photo = assetUrl(p.photoUrl);
  const groups = [
    [
      "skills",
      "Tools & languages",
      Object.entries(p.skills)
        .filter(([, values]) => values.length)
        .map(([key, values]) => (
          <p key={key}>
            <b>{key}</b>
            {values.join(", ")}
          </p>
        )),
    ],
    [
      "education",
      "Education",
      p.education.map((item) => (
        <p key={item.degree}>
          <b>{item.degree}</b>
          {item.school}
          <br />
          {item.years} · {item.result}
        </p>
      )),
    ],
    [
      "mentoring",
      "Teaching & leadership",
      (p.leadership || []).map((line) => <p key={line}>{line}</p>),
    ],
    [
      "certifications",
      "Certifications",
      (p.certifications || []).map((line) => <p key={line}>{line}</p>),
    ],
  ];
  return (
    <section className="folio-section bio" id="about">
      <div>
        <h2>
          About <em>me</em>
        </h2>
        {photo && (
          <img
            src={photo}
            loading="lazy"
            alt={p.name}
            onError={(e) => (e.currentTarget.hidden = true)}
          />
        )}
      </div>
      <div className="bio-content">
        <p className="statement">{p.about}</p>
        <p>{p.lookingFor}</p>
        {groups
          .filter(([, , content]) => content.length)
          .map(([id, title, content]) => (
            <details key={id} id={id}>
              <summary>{title}</summary>
              {content}
            </details>
          ))}
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <Cover />
      <Work />
      <Profile />
    </>
  );
}
function Colophon() {
  const { profile } = useContent();
  return (
    <footer>
      <Link to="/#home">
        <Mark /> {profile.name}
      </Link>
      <SocialLinks />
      <Link to="/#home">
        Back to top <Arrow angle={-45} />
      </Link>
    </footer>
  );
}
export default function Portfolio() {
  return (
    <div className="folio">
      <a className="jump" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route index element={<Home />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Contact />
      </main>
      <Colophon />
    </div>
  );
}

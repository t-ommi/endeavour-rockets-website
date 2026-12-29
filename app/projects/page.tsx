import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { archive, currentTeams, type Project } from "../site-data";

const eraCopy: Record<string, { title: string; copy: string }> = {
  "2025–26": {
    title: "SYSTEMS IN\nMOTION.",
    copy: "Competition flight, propulsion, ground systems and active control matured in parallel.",
  },
  "2019–25": {
    title: "FOUNDATIONS\nIN FLIGHT.",
    copy: "Projects developed between 2019 and 2025 established much of Endeavour’s present technical heritage.",
  },
};

function ProjectCollage({ projects, year }: { projects: Project[]; year: string }) {
  return <section className={`project-collage project-collage-count-${projects.length}`}>
    {projects.map((project, index) => <article className={`project-collage-item project-collage-${index + 1}`} key={project.name}>
      <img src={project.image} alt=""/>
      {project.secondaryImage && <img className="project-collage-secondary" src={project.secondaryImage} alt=""/>}
      <div className="team-collage-shade"/>
      <span>{String(index + 1).padStart(2, "0")} / {year}</span>
      <div className="project-collage-copy">
        <p>{project.category}</p>
        <h2>{project.name}</h2>
        <div className="project-collage-detail">
          <strong>{project.status}</strong>
          <p>{project.summary}</p>
          <div>{project.stats.map(stat => <span key={stat}>{stat}</span>)}</div>
        </div>
      </div>
    </article>)}
  </section>;
}

export default function ProjectsPage() {
  return <main>
    <SiteHeader/>
    <section className="page-hero archive-hero">
      <div>
        <p className="eyebrow"><span/> PROJECT ARCHIVE</p>
        <h1>BUILT.<br/><em>TESTED. FLOWN.</em></h1>
        <p>A record of Endeavour’s evolving vehicles, engines, aircraft, test systems and research programmes.</p>
      </div>
    </section>

    <section className="teams-current-intro projects-current-intro">
      <p className="section-index">CURRENT TRAJECTORY / 2026—27</p>
      <div>
        <h2>THE NEXT<br/>FLIGHT LINE.</h2>
        <p>Galvan leads the sounding-rocket programme. Payload combines payload science and spacecraft development, alongside a consolidated R&amp;D team.</p>
      </div>
    </section>
    <ProjectCollage projects={currentTeams.slice(0, 4)} year="2026—27"/>

    {Object.entries(archive).map(([year, projects], eraIndex) => <div className={`project-era project-era-${eraIndex + 1}`} key={year}>
      <section className="teams-current-intro project-era-intro">
        <p className="section-index">PROJECT ARCHIVE / {year}</p>
        <div>
          <h2>{eraCopy[year].title}</h2>
          <p>{eraCopy[year].copy}</p>
        </div>
      </section>
      <ProjectCollage projects={projects} year={year}/>
    </div>)}
    <SiteFooter/>
  </main>;
}

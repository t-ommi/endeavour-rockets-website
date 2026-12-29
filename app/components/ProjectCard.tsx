import type { Project } from "../site-data";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <article className="archive-card">
    <div className={`archive-image${project.secondaryImage ? " archive-image-pair" : ""}`}><img src={project.image} alt=""/>{project.secondaryImage && <img className="archive-secondary-image" src={project.secondaryImage} alt={`${project.name} project hardware`}/>}<span>{String(index + 1).padStart(2,"0")}</span></div>
    <div className="archive-card-body"><p className="card-category">{project.category}</p><h3>{project.name}</h3><p className="card-summary">{project.summary}</p><p className="card-detail">{project.detail}</p><div className="card-stats">{project.stats.map(stat => <span key={stat}>{stat}</span>)}</div></div>
  </article>;
}

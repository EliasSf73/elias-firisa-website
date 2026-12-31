import { featuredProjects, projectArchive } from "@/data/site";

export default function ProjectList({ archive = false }) {
  return (archive ? projectArchive : featuredProjects).map(p =>
    <article className="entry" key={p.href}>
      <small>{p.category}</small>
      <div>
        <h3><a href={p.href}>{p.title}</a></h3>
        <p>{p.summary}</p>
        {"joint" in p && p.joint === true && <p>With <a href="https://github.com/gadisa-firisa">Gadisa Firisa</a>.</p>}
      </div>
    </article>
  );
}

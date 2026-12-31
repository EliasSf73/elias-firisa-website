import ProjectList from "@/components/ProjectList";

export const metadata = { title: "Projects | Elias Firisa" };

export default function Projects() {
  return <div className="directory">
    <h1>Projects</h1>
    <p>Both featured image generation projects build on the <a href="https://github.com/KAIST-Visual-AI-Group/Diffusion-2025-Image_Challenge">KAIST course framework</a>.</p>
    <ProjectList />
    <h2>More projects</h2>
    <ProjectList archive />
  </div>;
}

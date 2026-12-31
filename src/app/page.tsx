import ProjectList from "@/components/ProjectList";
import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import FlowHero from "@/components/FlowHero";
import { contactLinks, experience, honors, notesUrl, saiUrl, seriesPlaylistUrl } from "@/data/site";

const base = process.env.NODE_ENV === "production" ? "/elias-firisa-website" : "";
const icons = [FiMail, FiGithub, FiLinkedin];

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Elias Firisa</h1>
        <img src={base + "/images/profilepic.jpg"} width={196} height={224} alt="Elias Firisa" />
        <div>
          <p>I graduated from <a href="https://www.kaist.ac.kr/en/">KAIST</a> with a degree in Brain and Cognitive Sciences. I now work as an AI engineer at <a href={saiUrl}>SAI Technologies</a>, where I build computer vision models for edge devices.</p>
          <p>I’m interested in how generative models learn representations and when they generalize or memorize their training data. I also study sparse coding, predictive coding and neural dynamics.</p>
          <div className="contacts">{contactLinks.map(({label,href},i) => {
            const Icon = icons[i];
            return <a key={label} href={href}><Icon aria-hidden="true" />{label}</a>;
          })}</div>
        </div>
      </section>
      <section className="study">
        <div>
          <small>Study notes &amp; videos</small>
          <h2>Diffusion and flow models</h2>
          <p>How do you turn random noise into an image? In these notes I start with probability, derive the models and work through examples in code.</p>
          <p>I also record some of our study group discussions. We work through the derivations together.</p>
          <div className="contacts">
            <a className="read" href={notesUrl}>Read the notes</a>
            <a href={seriesPlaylistUrl}>Watch the series</a>
          </div>
        </div>
        <FlowHero />
      </section>
      <section>
        <div className="heading"><h2>Selected projects</h2><Link href="/projects">All projects →</Link></div>
        <ProjectList />
      </section>
      <section>
        <h2>Experience</h2>
        {experience.map(r => <div className="entry" key={r.org}>
          <span>{r.dates}</span>
          <div>{r.orgHref ? <a href={r.orgHref}>{r.org}</a> : r.org}<p>{r.role}</p></div>
        </div>)}
        <details><summary>Education and honors</summary>
          <p>KAIST, B.S. in Brain and Cognitive Sciences, August 2026. Minor in Industrial and Systems Engineering.</p>
          {honors.map(h => <p key={h.title}>{h.title} ({h.year})</p>)}
        </details>
      </section>
    </div>
  );
}

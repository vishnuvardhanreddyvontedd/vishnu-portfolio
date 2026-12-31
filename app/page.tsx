import Link from "next/link";
import { CinematicHero } from "./components/cinematic-hero";
import { ExplodedProjectsVault } from "./components/exploded-projects";
import { ArrowUpRight } from "./components/icons";
import { Terminal } from "./components/terminal";
import { skills } from "./data/portfolio";

export default function Home() {
  return (
    <>
      <CinematicHero />

      <ExplodedProjectsVault />

      <section className="section shell skills-preview">
        <div>
          <p className="kicker">My toolkit</p>
          <h2>From interface to infrastructure.</h2>
          <p className="section-copy">
            I work across the stack, with a particular love for thoughtful
            interfaces, reliable data flows, and products that feel effortless.
          </p>
          <Link className="text-link" href="/about">More about me <ArrowUpRight /></Link>
        </div>
        <div className="skill-cloud">
          {skills.slice(0, 12).map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="section shell console-bottom-section">
        <div className="section-heading">
          <div>
            <p className="kicker">Interactive Console</p>
            <h2>Explore via command line.</h2>
          </div>
        </div>
        <p className="section-copy" style={{ marginTop: "-16px", marginBottom: "20px", maxWidth: "600px" }}>
          Tap any quick command or type <code style={{ fontFamily: "var(--font-mono)" }}>help</code> below to inspect credentials and projects.
        </p>
        <div className="terminal-container">
          <Terminal />
        </div>
      </section>
    </>
  );
}

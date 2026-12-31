"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "../data/portfolio";
import { ArrowUpRight } from "./icons";

export function ExplodedProjectsVault() {
  const [exploded, setExploded] = useState(false);

  return (
    <section id="projects-vault" className="section shell vault-section">
      <div className="section-heading vault-heading">
        <div>
          <p className="kicker">Interactive Showcase</p>
          <h2>Selected work, ready to inspect.</h2>
        </div>
        <div className="vault-header-actions">
          <button
            type="button"
            className="vault-toggle-btn"
            onClick={() => setExploded((prev) => !prev)}
            aria-expanded={exploded}
          >
            {exploded ? "Collapse Projects" : "Explore Projects"}
          </button>
          <Link className="text-link" href="/projects">
            Full architecture view <ArrowUpRight />
          </Link>
        </div>
      </div>

      {!exploded ? (
        <div className="vault-stage">
          <button
            type="button"
            onClick={() => setExploded(true)}
            className="vault-box"
            aria-label="Open Projects Box to view all shipped projects and links"
          >
            {/* Layered depth cards peeking out for tactile 3D stack feel */}
            <span className="vault-stack-layer vault-layer-back" aria-hidden="true" />
            <span className="vault-stack-layer vault-layer-mid" aria-hidden="true" />

            <div className="vault-core">
              <div className="vault-core-top">
                <span className="vault-tag">VAULT · 0{projects.length} MODULES</span>
                <span className="vault-pulse-pill">Click to explore</span>
              </div>

              <div className="vault-core-center">
                <span className="vault-box-label">PROJECTS</span>
                <p className="vault-box-sub">
                  NxtStep · Campout · GateFlow · College Management
                </p>
              </div>

              <div className="vault-core-bottom">
                <span>Tap box to explore live links &amp; repositories</span>
                <ArrowUpRight />
              </div>
            </div>
          </button>
        </div>
      ) : (
        <div className="exploded-grid" role="region" aria-label="Exploded projects list">
          {projects.map((project, idx) => (
            <article
              key={project.title}
              className={`exploded-card exploded-tone-${project.color}`}
              style={{ animationDelay: `${idx * 70}ms` }}
            >
              <div className="exploded-card-head">
                <span className="exploded-index">0{idx + 1}</span>
                <span className="exploded-type">{project.type}</span>
              </div>

              <div className="exploded-card-body">
                <h3>{project.title}</h3>
                <p>{project.shortDescription}</p>
                <div className="exploded-tags">
                  {project.tech.slice(0, 5).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="exploded-links">
                {"liveUrl" in project && project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="exploded-link exploded-link-primary"
                  >
                    Live App <ArrowUpRight />
                  </a>
                ) : null}
                {"repoUrl" in project && project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="exploded-link"
                  >
                    GitHub <ArrowUpRight />
                  </a>
                ) : null}
                <Link href="/projects" className="exploded-link">
                  Details <ArrowUpRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

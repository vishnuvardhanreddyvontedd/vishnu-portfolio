"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./icons";

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / total));
      setScrollProgress(raw);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const bgShiftY = Math.round(scrollProgress * 56);
  const bgScale = (1 + scrollProgress * 0.06).toFixed(3);
  const bgBlur = (scrollProgress * 3.5).toFixed(2);
  const subjectShiftY = Math.round(scrollProgress * -22);
  const subjectScale = (1 + scrollProgress * 0.045).toFixed(3);
  const fgShiftY = Math.round(scrollProgress * -34);

  return (
    <section ref={sectionRef} className="cine-hero" aria-label="Introduction">
      {/* Low-key lighting & background depth-of-field plane */}
      <div className="cine-backdrop" aria-hidden="true">
        <div className="cine-key-light" />
        <div className="cine-rim-light" />
        <div className="cine-dof-orb cine-dof-left" />
        <div className="cine-dof-orb cine-dof-right" />
        <div className="cine-grid-overlay" />
      </div>

      {/* Depth Layer 2: Giant Architectural Type IN the Scene (Behind Portrait) */}
      <div
        className="cine-type-layer"
        aria-hidden="true"
        style={{
          transform: `translate3d(0, ${bgShiftY}px, 0) scale(${bgScale})`,
          filter: `blur(${bgBlur}px)`,
        }}
      >
        <span className="cine-bg-word">VISHNU</span>
        <span className="cine-bg-word cine-bg-word-outline">VARDHAN</span>
        <span className="cine-bg-word">REDDY</span>
      </div>

      {/* Depth Layer 3: Sharp Focal Portrait (Overlapping the Background Type) */}
      <div
        className="cine-portrait-stage"
        style={{
          transform: `translate3d(0, ${subjectShiftY}px, 0) scale(${subjectScale})`,
        }}
      >
        <div className="cine-portrait-card">
          <Image
            src="/vishnu-vardhan-reddy.jpg"
            alt="Vishnu Vardhan Reddy Vonteddu"
            fill
            priority
            sizes="(max-width: 768px) 92vw, 480px"
            className="cine-portrait-img"
          />
          <div className="cine-portrait-vignette" aria-hidden="true" />
        </div>
      </div>

      {/* Depth Layer 4: Foreground Copy, Status & Actions */}
      <div
        className="cine-foreground shell"
        style={{
          transform: `translate3d(0, ${fgShiftY}px, 0)`,
        }}
      >
        <div className="cine-copy-col">
          <p className="cine-status">
            <span className="cine-status-dot" aria-hidden="true" />
            Available for full-time roles · Full Stack Developer
          </p>

          <h1 className="cine-headline">
            Engineering web &amp; mobile products that <em>perform.</em>
          </h1>

          <p className="cine-lead">
            <strong>Vishnu Vardhan Reddy</strong> — shipping cross-platform applications across{" "}
            <strong>Next.js</strong>, <strong>React Native (Expo)</strong>,{" "}
            <strong>Flutter</strong>, and <strong>Supabase</strong>.
          </p>

          <div className="cine-actions">
            <a className="button cine-btn-primary" href="#projects-vault">
              Explore projects <ArrowUpRight />
            </a>
            <a
              className="button cine-btn-ghost"
              href="https://drive.google.com/file/d/1fd66DRlcBzw4_YNRjNiXyxZ8ahVcm0HY/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View resume
            </a>
          </div>
        </div>

        <dl className="cine-metrics">
          <div className="cine-metric">
            <dt>04</dt>
            <dd>Shipped apps</dd>
          </div>
          <div className="cine-metric">
            <dt>7+ mo</dt>
            <dd>Production exp</dd>
          </div>
          <div className="cine-metric">
            <dt>Web &amp; App</dt>
            <dd>Cross-platform</dd>
          </div>
        </dl>
      </div>

      {/* Soft Foreground Depth-of-Field Vignette + Scroll Cue */}
      <div className="cine-floor-fade" aria-hidden="true" />
      <div className="cine-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
      <Link href="/contact" className="sr-only">
        Contact Vishnu
      </Link>
    </section>
  );
}

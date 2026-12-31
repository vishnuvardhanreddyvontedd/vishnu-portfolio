"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MenuIcon } from "./icons";
import { launchThemeSprinkles } from "./theme-sprinkles";

const links = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
];

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "light" ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function buildRadialWaveKeyframes(x: number, y: number, maxRadius: number): Keyframe[] {
  const points = 72;
  const frames = [
    { ratio: 0, amp1: 0, amp2: 0, phase: 0 },
    { ratio: 0.14, amp1: 0.036, amp2: 0.015, phase: 0.35 },
    { ratio: 0.34, amp1: 0.052, amp2: 0.022, phase: 0.9 },
    { ratio: 0.56, amp1: 0.056, amp2: 0.024, phase: 1.55 },
    { ratio: 0.78, amp1: 0.044, amp2: 0.018, phase: 2.15 },
    { ratio: 0.96, amp1: 0.022, amp2: 0.01, phase: 2.65 },
    { ratio: 1.14, amp1: 0, amp2: 0, phase: 3.0 },
  ];

  return frames.map(({ ratio, amp1, amp2, phase }) => {
    const coords: string[] = [];
    for (let i = 0; i < points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const waveOffset =
        amp1 * Math.sin(angle * 5 + phase) + amp2 * Math.cos(angle * 3 - phase * 0.7);
      const radius = Math.max(0, maxRadius * (ratio + waveOffset));
      const px = x + radius * Math.cos(angle);
      const py = y + radius * Math.sin(angle);
      coords.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
    }
    return { clipPath: `polygon(${coords.join(", ")})` };
  });
}

export function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const activeSprinklesCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    // Use timeout to prevent synchronous state setting in effect warnings
    const timer = setTimeout(() => {
      setTheme(isDark ? "dark" : "light");
    }, 0);
    return () => {
      clearTimeout(timer);
      activeSprinklesCleanupRef.current?.();
      activeSprinklesCleanupRef.current = null;
    };
  }, []);

  const applyThemeDom = (nextTheme: "light" | "dark") => {
    setTheme(nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    }
  };

  const toggleTheme = (event?: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme: "light" | "dark" = theme === "light" ? "dark" : "light";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startVT = (
      document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      }
    ).startViewTransition;

    if (!startVT || reducedMotion) {
      applyThemeDom(nextTheme);
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect();
    const x =
      event && event.clientX > 0
        ? event.clientX
        : rect
          ? rect.left + rect.width / 2
          : window.innerWidth / 2;
    const y =
      event && event.clientY > 0
        ? event.clientY
        : rect
          ? rect.top + rect.height / 2
          : window.innerHeight / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = startVT.call(document, () => {
      flushSync(() => {
        applyThemeDom(nextTheme);
      });
    });

    void transition.ready.then(() => {
      activeSprinklesCleanupRef.current?.();
      activeSprinklesCleanupRef.current = launchThemeSprinkles({
        x,
        y,
        maxRadius,
        targetTheme: nextTheme,
      });

      document.documentElement.animate(buildRadialWaveKeyframes(x, y, maxRadius), {
        duration: 920,
        easing: "cubic-bezier(0.37, 0, 0.22, 1)",
        pseudoElement: "::view-transition-new(root)",
      });
    });
  };

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Vishnu Vardhan Reddy, home">
          <span className="brand-mark" style={{ position: "relative", overflow: "hidden" }}>
            <Image
              src="/vishnu-vardhan-reddy.jpg"
              alt="Vishnu Vardhan Reddy logo"
              fill
              sizes="34px"
              style={{ objectFit: "cover", objectPosition: "53% 20%" }}
            />
          </span>
          <span>Vishnuvardhan Reddy</span>
        </Link>
        
        <div className="nav-links">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                href={link.href} 
                key={link.href} 
                className={isActive ? "active" : ""}
              >
                {link.label}
              </Link>
            );
          })}
          
          <button 
            onClick={toggleTheme} 
            className="theme-toggle" 
            aria-label="Toggle visual theme"
          >
            <ThemeIcon theme={theme} />
          </button>
          
          <Link className={`nav-cta ${pathname === "/contact" ? "active" : ""}`} href="/contact">Let&apos;s talk</Link>
        </div>

        <div className="nav-actions-mobile">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle" 
            aria-label="Toggle visual theme"
          >
            <ThemeIcon theme={theme} />
          </button>
          
          <details className="mobile-nav">
            <summary aria-label="Open navigation"><MenuIcon /></summary>
            <div className="mobile-panel">
              <Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link>
              {links.map((link) => (
                <Link 
                  href={link.href} 
                  key={link.href}
                  className={pathname === link.href ? "active" : ""}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/contact" className={pathname === "/contact" ? "active" : ""}>Let&apos;s talk</Link>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

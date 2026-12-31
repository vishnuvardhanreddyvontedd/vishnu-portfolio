"use client";

import { useEffect } from "react";

export default function AnimatedFavicon() {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let link = document.querySelector<HTMLLinkElement>("link[data-animated-favicon='true']");
    if (!link) {
      // Remove static icon links so the animated canvas icon remains active
      document
        .querySelectorAll<HTMLLinkElement>("link[rel='icon'], link[rel='shortcut icon']")
        .forEach((el) => el.remove());

      link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.setAttribute("data-animated-favicon", "true");
      document.head.appendChild(link);
    }

    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawFrame = () => {
      const phase = (frame % 24) / 24;
      const pulse = 0.5 + 0.5 * Math.sin(phase * Math.PI * 2);

      ctx.clearRect(0, 0, 64, 64);

      // Rounded dark square badge matching V3R artwork
      const r = 14;
      ctx.beginPath();
      ctx.moveTo(r, 2);
      ctx.lineTo(62 - r, 2);
      ctx.quadraticCurveTo(62, 2, 62, 2 + r);
      ctx.lineTo(62, 62 - r);
      ctx.quadraticCurveTo(62, 62, 62 - r, 62);
      ctx.lineTo(r, 62);
      ctx.quadraticCurveTo(2, 62, 2, 62 - r);
      ctx.lineTo(2, 2 + r);
      ctx.quadraticCurveTo(2, 2, r, 2);
      ctx.closePath();

      ctx.fillStyle = "#111114";
      ctx.fill();

      // Subtle animated lime rim border pulse
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = `rgba(180, 240, 60, ${(0.28 + pulse * 0.52).toFixed(2)})`;
      ctx.stroke();

      // Subtle animated sheen sweep behind the V3R monogram
      const sweepX = -24 + phase * 112;
      const grad = ctx.createLinearGradient(sweepX, 0, sweepX + 28, 64);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.5, "rgba(255,255,255,0.10)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save();
      ctx.clip();
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      ctx.restore();

      // Draw crisp "V" (white)
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 28px system-ui, -apple-system, Arial, sans-serif";
      ctx.fillText("V", 15, 36);

      // Draw crisp "3" (animated lime glow/brightness)
      ctx.save();
      ctx.shadowColor = "rgba(180, 240, 60, 0.75)";
      ctx.shadowBlur = 3 + pulse * 6;
      ctx.fillStyle = pulse > 0.5 ? "#C7FA4E" : "#B4F03C";
      ctx.font = "900 21px system-ui, -apple-system, Arial, sans-serif";
      ctx.fillText("3", 31, 27 + (reducedMotion ? 0 : Math.sin(phase * Math.PI * 2) * 1.4));
      ctx.restore();

      // Draw crisp "R" (white)
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 28px system-ui, -apple-system, Arial, sans-serif";
      ctx.fillText("R", 48, 36);

      if (link) {
        link.href = canvas.toDataURL("image/png");
      }

      frame += 1;
    };

    drawFrame();
    if (reducedMotion) return;

    const timer = window.setInterval(drawFrame, 160);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return null;
}

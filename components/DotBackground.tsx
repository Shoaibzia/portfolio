"use client";

import { useEffect, useRef } from "react";

const SPACING = 28; // matches the original 28px grid
const TWINKLE_RATIO = 0.7; // fraction of dots that twinkle
const DOT_RADIUS = 2.4; // bumped up from 1 for bigger, more visible dots

type Dot = {
  x: number;
  y: number;
  isTwinkler: boolean;
  baseAlpha: number;
  amp: number;
  speed: number;
  phase: number;
  accent: boolean;
};

export default function DotBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let dots: Dot[] = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let rafId = 0;

    const styles = getComputedStyle(document.documentElement);
    const lineSoft = styles.getPropertyValue("--line-soft").trim() || "#1a3c63";
    const copper = styles.getPropertyValue("--copper").trim() || "#e8a33d";
    const cyan = styles.getPropertyValue("--cyan").trim() || "#7db8dc";
    const inkBg = styles.getPropertyValue("--ink-800").trim() || "#0b2545";

    function buildDots() {
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const next: Dot[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isTwinkler = Math.random() < TWINKLE_RATIO;
          next.push({
            x: c * SPACING + 1,
            y: r * SPACING + 1,
            isTwinkler,
            baseAlpha: isTwinkler ? 0.05 : 0.35,
            amp: isTwinkler ? 0.55 + Math.random() * 0.4 : 0,
            speed: 0.4 + Math.random() * 0.9,
            phase: Math.random() * Math.PI * 2,
            accent: isTwinkler && Math.random() < 0.3,
          });
        }
      }
      dots = next;
    }

    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
    }

    function drawStatic() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = inkBg;
      ctx.fillRect(0, 0, width, height);
      for (const dot of dots) {
        ctx.beginPath();
        ctx.fillStyle = lineSoft;
        ctx.globalAlpha = dot.isTwinkler ? dot.baseAlpha + dot.amp * 0.5 : dot.baseAlpha;
        ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function drawFrame(t: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = inkBg;
      ctx.fillRect(0, 0, width, height);
      const time = t / 1000;
      for (const dot of dots) {
        let alpha = dot.baseAlpha;
        let color = lineSoft;
        if (dot.isTwinkler) {
          const wave = Math.sin(time * dot.speed + dot.phase);
          const twinkle = Math.max(0, wave); // only brighten, never negative
          alpha = dot.baseAlpha + dot.amp * twinkle;
          if (dot.accent && twinkle > 0.7) {
            color = Math.random() < 0.5 ? copper : cyan;
          }
        }
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.globalAlpha = Math.min(alpha, 1);
        if (dot.isTwinkler) {
          ctx.shadowColor = color;
          ctx.shadowBlur = 4 * Math.max(0, alpha - dot.baseAlpha);
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(drawFrame);
    }

    function start() {
      resize();
      if (reduceMotionQuery.matches) {
        drawStatic();
      } else {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    start();

    const onResize = () => {
      stop();
      start();
    };
    window.addEventListener("resize", onResize);

    const onMotionChange = () => {
      stop();
      start();
    };
    reduceMotionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      reduceMotionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}

"use client";

import { useEffect, useState } from "react";

type Align = "start" | "end" | "middle";

const NODES: Array<{
  x: number;
  y: number;
  label: string;
  sub: string;
  align: Align;
}> = [
  { x: 70, y: 40, label: "CLIENT", sub: "browser / device", align: "start" },
  {
    x: 70,
    y: 110,
    label: "FRONTEND",
    sub: "React.js · Next.js",
    align: "start",
  },
  {
    x: 220,
    y: 150,
    label: "API LAYER",
    sub: "REST · GraphQL",
    align: "middle",
  },
  { x: 380, y: 90, label: "BACKEND", sub: "Node.js · Express", align: "end" },
  { x: 380, y: 210, label: "CMS", sub: "WordPress", align: "end" },
  {
    x: 300,
    y: 260,
    label: "END USERS",
    sub: "thousands, concurrent",
    align: "middle",
  },
];

const LINKS: Array<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
}> = [
  { x1: 70, y1: 40, x2: 70, y2: 110, delay: 0 },
  { x1: 70, y1: 110, x2: 220, y2: 150, delay: 0.5 },
  { x1: 220, y1: 150, x2: 380, y2: 90, delay: 1 },
  { x1: 220, y1: 150, x2: 380, y2: 210, delay: 1 },
  { x1: 380, y1: 90, x2: 300, y2: 260, delay: 1.5 },
  { x1: 380, y1: 210, x2: 300, y2: 260, delay: 1.5 },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function Node({ x, y, label, sub, align }: (typeof NODES)[number]) {
  const tx = align === "start" ? x + 14 : align === "end" ? x - 14 : x;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r="5.5"
        fill="var(--ink-800)"
        stroke="var(--copper)"
        strokeWidth="2"
      />
      <circle
        cx={x}
        cy={y}
        r="5.5"
        fill="none"
        stroke="var(--copper)"
        strokeWidth="1"
        className="node-pulse"
        style={{ transformOrigin: `${x}px ${y}px` }}
      />
      <text
        x={tx}
        y={y - 4}
        textAnchor={align}
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill="var(--paper)"
      >
        {label}
      </text>
      <text
        x={tx}
        y={y + 11}
        textAnchor={align}
        fontFamily="var(--font-mono)"
        fontSize="9"
        fill="var(--muted)"
      >
        {sub}
      </text>
    </g>
  );
}

function Link({
  x1,
  y1,
  x2,
  y2,
  delay,
  animate,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
  animate: boolean;
}) {
  const d = `M${x1},${y1} L${x2},${y2}`;
  return (
    <g>
      <path
        d={d}
        stroke="var(--line)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        fill="none"
        className={animate ? "flow-line" : undefined}
      />
      {animate && (
        <circle r="3" fill="var(--cyan)">
          <animateMotion
            path={d}
            dur="2.4s"
            begin={`${delay}s`}
            repeatCount="indefinite"
            calcMode="linear"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.08;0.85;1"
            dur="2.4s"
            begin={`${delay}s`}
            repeatCount="indefinite"
          />
        </circle>
      )}
    </g>
  );
}

export default function SchematicDiagram() {
  const reducedMotion = useReducedMotion();
  const animate = !reducedMotion;

  return (
    <svg
      viewBox="0 0 460 300"
      className="h-auto w-full max-w-md"
      role="img"
      aria-label="Schematic of Shoaib's technical stack: client interfaces connect through a frontend layer built in React and Next.js, into an API layer of REST and GraphQL services, out to Node.js/Express and WordPress, serving end users. Animated dots show data flowing through the pipeline."
    >
      {LINKS.map((l, i) => (
        <Link key={i} {...l} animate={animate} />
      ))}
      {NODES.map((n) => (
        <Node key={n.label} {...n} />
      ))}
    </svg>
  );
}

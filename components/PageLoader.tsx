"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function PageLoader({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(true);
  const doneRef = useRef(false);

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      setProgress((p) => {
        if (doneRef.current) return p;
        // Ease toward 88%, real completion (window load) takes it the rest of the way.
        const next = p + (88 - p) * 0.05 + 0.3;
        return Math.min(next, 88);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    let readyTimer: ReturnType<typeof setTimeout>;
    let unmountTimer: ReturnType<typeof setTimeout>;

    const finish = () => {
      doneRef.current = true;
      setProgress(100);
      readyTimer = setTimeout(() => setReady(true), 350);
      unmountTimer = setTimeout(() => setMounted(false), 950);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", finish);
      clearTimeout(readyTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mounted ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted]);

  const displayProgress = Math.round(progress);

  return (
    <>
      {mounted && (
        <div
          aria-hidden={ready}
          role={ready ? undefined : "status"}
          aria-live={ready ? undefined : "polite"}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-900 transition-opacity duration-500 ease-out ${
            ready ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 64 64"
              className="spin-slow h-12 w-12"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="var(--line)"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="var(--copper)"
                strokeWidth="1.5"
                strokeDasharray="30 200"
                strokeLinecap="round"
              />
              <path
                d="M32 10 V20 M32 44 V54 M10 32 H20 M44 32 H54"
                stroke="var(--muted)"
                strokeWidth="1"
              />
            </svg>

            <p className="label-tag mt-5">Loading portfolio</p>

            <p className="mt-2 font-mono text-4xl font-medium tabular-nums text-copper">
              {String(displayProgress).padStart(3, "0")}%
            </p>

            <div className="mt-5 h-px w-56 bg-line-soft">
              <div
                className="h-full bg-copper transition-[width] duration-150 ease-out"
                style={{ width: `${displayProgress}%` }}
              />
            </div>

            <p className="sr-only">
              Loading page, {displayProgress} percent complete.
            </p>
          </div>
        </div>
      )}

      <div
        className={`transition-all duration-700 ease-out ${
          ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {children}
      </div>
    </>
  );
}

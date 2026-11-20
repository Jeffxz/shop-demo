"use client";

import { useEffect } from "react";

// Ships this page's Istanbul counters (window.__coverage__) to /api/coverage.
// Rendered only when NEXT_PUBLIC_COVERAGE=1. Counters live for one page load,
// so each load gets its own id and every report overwrites the previous one.
const pageId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

declare global {
  interface Window {
    __coverage__?: unknown;
    __flushCoverage__?: () => Promise<void>;
  }
}

function payload() {
  return JSON.stringify({ id: pageId, coverage: window.__coverage__ });
}

async function flush() {
  if (!window.__coverage__) return;
  await fetch("/api/coverage", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload(),
    keepalive: true,
  });
}

export function CoverageReporter() {
  useEffect(() => {
    window.__flushCoverage__ = flush;
    const timer = setInterval(() => void flush().catch(() => {}), 3000);
    const onHide = () => {
      if (window.__coverage__) {
        navigator.sendBeacon("/api/coverage", new Blob([payload()], { type: "application/json" }));
      }
    };
    const onVisibility = () => document.visibilityState === "hidden" && onHide();
    window.addEventListener("pagehide", onHide);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return null;
}

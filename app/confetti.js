"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ConfettiAnimation = dynamic(() => import("./confetti-animation"), {
  ssr: false,
});

export default function PageConfetti() {
  const [enabled, setEnabled] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelScheduled = () => {};

    const scheduleAnimation = () => {
      cancelScheduled();
      if (reducedMotion.matches) {
        setEnabled(false);
        return;
      }

      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(() => setEnabled(true), {
          timeout: 1000,
        });
        cancelScheduled = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(() => setEnabled(true), 200);
        cancelScheduled = () => window.clearTimeout(id);
      }
    };

    scheduleAnimation();
    reducedMotion.addEventListener("change", scheduleAnimation);
    return () => {
      cancelScheduled();
      reducedMotion.removeEventListener("change", scheduleAnimation);
    };
  }, [finished]);

  if (!enabled || finished) return null;

  return <ConfettiAnimation onComplete={() => setFinished(true)} />;
}

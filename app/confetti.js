"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function PageConfetti() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  if (!size.width || !size.height) return null;

  return (
    <Confetti
      {...size}
      numberOfPieces={180}
      recycle={false}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 2, pointerEvents: "none" }}
    />
  );
}

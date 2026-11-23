"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiAnimation({ onComplete }) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setSize((current) =>
        current.width === width && current.height === height
          ? current
          : { width, height },
      );
    };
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
      onConfettiComplete={onComplete}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 2, pointerEvents: "none" }}
    />
  );
}

'use client';

import { useEffect, useState } from 'react';
import './confetti.css';

const CONFETTI_COUNT = 150;

export default function Confetti() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Only render on the client
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div className="confetti-container" aria-hidden="true">
      {Array.from({ length: CONFETTI_COUNT }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

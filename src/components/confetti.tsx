'use client';

import { useEffect, useState } from 'react';
import './confetti.css';

const CONFETTI_COUNT = 150;

export default function Confetti() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div className="confetti-container" aria-hidden="true">
      {Array.from({ length: CONFETTI_COUNT }).map((_, i) => (
        <i key={i} className="confetti-piece"></i>
      ))}
    </div>
  );
}

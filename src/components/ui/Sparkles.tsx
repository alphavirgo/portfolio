'use client';
import React, { useEffect, useState } from 'react';

type S = { l: number; t: number; s: number; d: number; dur: number };

export const SparkleLayer: React.FC = () => {
  const [items, setItems] = useState<S[]>([]);
  useEffect(() => {
    setItems(Array.from({ length: 22 }, () => ({
      l: Math.random() * 100, t: Math.random() * 100, s: 10 + Math.random() * 18, d: Math.random() * 5, dur: 3 + Math.random() * 3,
    })));
  }, []);
  return (
    <div className="sparkles" aria-hidden="true">
      {items.map((x, i) => (
        <span key={i} className="sp" style={{ left: `${x.l}%`, top: `${x.t}%`, fontSize: x.s, animationDelay: `${x.d}s`, animationDuration: `${x.dur}s` }}>✦</span>
      ))}
    </div>
  );
};

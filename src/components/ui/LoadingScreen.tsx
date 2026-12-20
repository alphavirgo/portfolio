'use client';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setP((v) => Math.min(100, v + 5 + Math.random() * 9)), 60);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (p >= 100) { const t = setTimeout(() => setDone(true), 300); return () => clearTimeout(t); }
  }, [p]);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} aria-hidden="true">
          <h2>FAIZA AHMED</h2>
          <p className="mono">INITIALIZING PORTFOLIO // MBBS · AJKMC</p>
          <div className="lbar"><i style={{ width: `${p}%` }} /></div>
          <span className="mono gold">{Math.floor(p)}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

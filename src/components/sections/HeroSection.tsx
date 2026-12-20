'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { PhotoFrame } from '@/components/ui/PhotoFrame';
import { PHOTOS } from '@/data/content';

const STATS = [
  ['2nd Year', 'MBBS Student', 'AJKMC'], ['Profession', 'To Be A Doctor', 'Academic achievement'],
  ['Skills', 'Communication', 'Public speaking & hosting'], [' Leadership', 'PBL Group Leader', 'Sports House Captain'],
];

export const HeroSection: React.FC = () => (
  <section id="hero" className="hero">
    <div className="container">
      <div className="herogrid">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.5 }}>
          <div className="badge mono"><Sparkles size={14} />Future doctor · Leader · Creative</div>
          <h1>Faiza <span className="grad">Ahmed</span></h1>
          <p className="sub">A curious, disciplined medical student who believes medicine is a way to serve humanity with knowledge and compassion.</p>
          <div className="ctas">
            <a href="#leadership" className="btn pri">Explore Achievements <ArrowRight size={20} /></a>
            <a href="#reflection" className="btn pri">True Reflection <ArrowRight size={20} /></a>
          </div>
          <p className="loc mono"><MapPin size={14} />Muzaffarabad, Azad Jammu &amp; Kashmir, Pakistan</p>
        </motion.div>
        <div className="hphoto"><PhotoFrame src={PHOTOS.hero} alt="Portrait of Faiza Ahmed" label="Photo coming soon" /></div>
      </div>
      <div className="stats">
        {STATS.map(([b, s, m]) => (
          <motion.div key={b} className="glass stat" whileHover={{ y: -4 }}><b>{b}</b><span>{s}</span><small>{m}</small></motion.div>
        ))}
      </div>
    </div>
  </section>
);

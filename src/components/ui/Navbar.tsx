'use client';
import React, { useState } from 'react';
import { Stethoscope, Menu, X, Send } from 'lucide-react';
import { NAV } from '@/data/content';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="glass navin">
        <a href="#hero" className="brand" aria-label="Faiza Ahmed home">
          <div className="logo"><Stethoscope size={20} /></div>
          <div>
            <div className="bname">Faiza<span>.MD</span></div>
            <div className="bsub"><i />MBBS · 2nd Year</div>
          </div>
        </a>
        <nav className={`links${open ? ' open' : ''}`} aria-label="Main">
          {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <a href="#contact" className="btn pri" style={{ padding: '.5rem 1.1rem' }}><Send size={14} />Contact</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

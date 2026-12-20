'use client';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ROLES, type Cat } from '@/data/content';

const TABS: { k: 'all' | Cat; l: string }[] = [
  { k: 'all', l: 'All' }, { k: 'lead', l: 'Leadership' }, { k: 'host', l: 'Hosting & Events' }, { k: 'create', l: 'Creative & Social' },
];

export const LeadershipSection: React.FC = () => {
  const [f, setF] = useState<'all' | Cat>('all');
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="leadership" className="sec">
      <div className="container">
        <SectionHeader tag="Leadership & achievements" title="Leading with Heart" sub="Pick a filter, then open a card for more." />
        <div className="tabs" role="tablist">
          {TABS.map((t) => <button key={t.k} className={f === t.k ? 'on' : ''} onClick={() => setF(t.k)}>{t.l}</button>)}
        </div>
        <motion.div layout className="grid g3">
          <AnimatePresence mode="popLayout">
            {ROLES.filter((r) => f === 'all' || r.c === f).map(({ t, s, d, Icon }) => (
              <motion.article layout key={t} className="glass role" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                <div className="ico"><Icon size={22} /></div>
                <h3>{t}</h3><p>{s}</p>
                <button className="more" aria-expanded={open === t} onClick={() => setOpen(open === t ? null : t)}>
                  {open === t ? 'Hide details' : 'Inspect details'}<ChevronDown size={14} style={{ transform: open === t ? 'rotate(180deg)' : 'none' }} />
                </button>
                <AnimatePresence initial={false}>
                  {open === t && <motion.div className="det" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}><p style={{ paddingTop: 8 }}>{d}</p></motion.div>}
                </AnimatePresence>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

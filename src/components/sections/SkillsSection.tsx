import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { SKILLS } from '@/data/content';

export const SkillsSection: React.FC = () => (
  <section id="skills" className="sec alt">
    <div className="container">
      <SectionHeader tag="Skills & expertise" title="What I Bring" sub="Organized by category." />
      <div className="grid g3">
        {SKILLS.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.1}>
            <div className="glass card"><p className="mono gold">{s.t}</p><ul className="chips">{s.i.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';

const STEPS = [
  ['Phase 1', 'Matriculation & Intermediate', 'Completed school and college education at READ Foundation.'],
  ['Phase 2', 'Admitted to MBBS ', 'Secured admission to Azad Jammu & Kashmir Medical College (AJKMC) on merit, a key academic achievement.'],
  ['Phase 3 · Now', '2nd Year MBBS', 'Currently studying at AJKMC, Muzaffarabad, while leading, presenting and serving.'],
];

export const JourneySection: React.FC = () => (
  <section id="journey" className="sec alt">
    <div className="container">
      <SectionHeader tag="Academic journey" title="The Path to Medicine" sub="From READ Foundation to the wards of AJKMC." />
      <ol className="tl">
        {STEPS.map(([k, t, d]) => (
          <li key={t}><Reveal><span className="mono gold">{k}</span><h3>{t}</h3><p>{d}</p></Reveal></li>
        ))}
      </ol>
    </div>
  </section>
);

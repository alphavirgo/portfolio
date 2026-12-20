import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import paras from '@/data/reflection.json';

export const ReflectionSection: React.FC = () => (
  <section id="reflection" className="sec alt">
    <div className="container">
      <SectionHeader tag="Personal reflection" title="A Lesson Beyond Medicine" />
      <Reveal>
        <div className="glass read">
          {paras.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          <blockquote>True success is not only achieving my own goals, but becoming a source of support for others: to heal, to serve, and to give hope.</blockquote>
        </div>
      </Reveal>
    </div>
  </section>
);

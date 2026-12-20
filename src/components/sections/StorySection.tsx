import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';

const CARDS = [
  ['1. The Calling', 'I have always been interested in medical subjects and in understanding how the human body works. I want to use that knowledge to help people. For me, medicine is a way to serve humanity with knowledge and compassion.', 'Medicine as service, not only a profession.'],
  ['2. Beyond Medicine', 'I am passionate about Learning Content Creation,I love to read novels. I also enjoy learning makeup skills, cooking new recipes and gardening. Exploring new ideas, stories and trends keeps me motivated and open-minded.', 'Creativity keeps me curious.'],
  ['3. The Goal', 'To become a competent, skillful, knowledgeable, ethical and empathetic doctor who treats patients not only with medicine, but with kindness and understanding.', 'Competent. Ethical. Empathetic.'],
];

export const StorySection: React.FC = () => (
  <section id="story" className="sec">
    <div className="container">
      <SectionHeader tag="About me" title="Why I Chose Medicine" sub="Curious, creative and disciplined, with a soft heart." />
      <div className="grid g3">
        {CARDS.map(([t, p, n], i) => (
          <Reveal key={t} delay={i * 0.1}><article className="glass card"><h3>{t}</h3><p>{p}</p><p className="note">✓ {n}</p></article></Reveal>
        ))}
      </div>
    </div>
  </section>
);

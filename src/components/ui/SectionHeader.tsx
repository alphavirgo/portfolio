import React from 'react';
import { Reveal } from './Reveal';

export const SectionHeader: React.FC<{ tag: string; title: string; sub?: string }> = ({ tag, title, sub }) => (
  <Reveal className="head"><p className="mono">{tag}</p><h2>{title}</h2>{sub && <p>{sub}</p>}</Reveal>
);

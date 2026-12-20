import React from 'react';
import { Instagram, Facebook } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SOCIALS } from '@/data/content';

const ICONS = { Instagram, Facebook } as const;

export const ConnectSection: React.FC = () => (
  <section id="connect" className="sec">
    <div className="container">
      <SectionHeader tag="Social media & connect" title="Creative Content & Community Work" sub="Follow Faiza online." />
      <div className="socials">
        {SOCIALS.map((s) => {
          const Icon = ICONS[s.name as keyof typeof ICONS];
          return s.url ? (
            <a key={s.name} className="soc" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in new tab)`}><Icon size={20} />{s.name}</a>
          ) : (
            <span key={s.name} className="soc off"><Icon size={20} />{s.name} <small>link coming soon</small></span>
          );
        })}
      </div>
    </div>
  </section>
);

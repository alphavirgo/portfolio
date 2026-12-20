import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { PhotoFrame } from '@/components/ui/PhotoFrame';
import { PHOTOS } from '@/data/content';

const A = ['Medical presentations and group discussions in MBBS', 'Practical demonstrations', 'Academic and awareness seminars', 'Workshops at the AJKMC Symposium'];
const B = ['Participation in college cultural activities', 'Hosting community and charity events', 'Social work and educational awareness activities'];

export const EngagementSection: React.FC = () => (
  <section id="engagement" className="sec">
    <div className="container">
      <SectionHeader tag="Academic & Community Engagement" title="Learning, Sharing, Serving" />
      <div className="grid g2">
        {[A, B].map((l, i) => <Reveal key={i} delay={i * 0.1}><ul className="glass list">{l.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>)}
      </div>
      <Reveal>
        <div className="glass feat">
          <p className="mono gold">Featured community experience</p>
          <h3>Hosting a Charity Program for Orphan Students</h3>
          <p>Faiza hosted a program where orphan students shared their educational journeys and success stories to inspire support for their education.</p>
          <ul className="chips">{['Empathy', 'Communication', 'Social responsibility', 'Public speaking', 'Commitment to education & service'].map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </Reveal>
      <h3 className="gt">Gallery</h3>
      <div className="gal">
        <PhotoFrame square src={PHOTOS.g1} alt="Event photo" label="Event photo" />
        <PhotoFrame square src={PHOTOS.g2} alt="Academic activity photo" label="Academic photo" />
        <PhotoFrame square src={PHOTOS.g3} alt="Community event photo" label="Community photo" />
      </div>
    </div>
  </section>
);

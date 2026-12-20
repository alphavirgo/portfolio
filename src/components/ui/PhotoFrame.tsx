import React from 'react';
import { Camera } from 'lucide-react';

export const PhotoFrame: React.FC<{ src: string; alt: string; label: string; square?: boolean }> = ({ src, alt, label, square }) => (
  <div className={`ph${square ? ' sq' : ''}${src ? ' solid' : ''}`}>
    {src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} loading="lazy" />
    ) : (
      <><Camera size={78} /><span className="mono">{label}</span></>
    )}
  </div>
);

import React from 'react';

export const Footer: React.FC = () => (
  <footer>
    <div className="bname">Faiza<span>.MD</span></div>
    <p>MBBS Student · Azad Jammu &amp; Kashmir Medical College · Muzaffarabad, Pakistan</p>
    <p style={{ marginTop: 10, fontSize: '.8rem' }}>© {new Date().getFullYear()} Faiza Ahmed</p>
  </footer>
);

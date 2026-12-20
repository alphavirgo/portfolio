'use client';
import React, { useState } from 'react';
import { Copy, Check, Mail, Send } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EMAIL } from '@/data/content';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [msg, setMsg] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setMsg(EMAIL); }
  };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get('m')}\n\n${d.get('n')} (${d.get('e')})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Message from ' + d.get('n'))}&body=${encodeURIComponent(body)}`;
    setMsg('Opening your email app...');
  };
  return (
    <section id="contact" className="sec alt">
      <div className="container">
        <SectionHeader tag="Contact" title="Let's Connect" sub="For mentorship, collaboration, events or community initiatives." />
        <div className="grid g2" style={{ alignItems: 'start' }}>
          <div className="glass card">
            <p className="mono gold">Direct email* </p><p className="mail">{EMAIL}</p>
            <div className="row">
              <button className="btn pri" onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied!' : 'Copy Email'}</button>
              <a className="btn pri" href={`mailto:${EMAIL}`}><Mail size={16} />Write an Email</a>
            </div>
          </div>
          <form className="glass card" onSubmit={submit}>
            <label>Full Name *<input name="n" required autoComplete="name" /></label>
            <label>Email Address *<input name="e" type="email" required autoComplete="email" /></label>
            <label>Message *<textarea name="m" rows={4} required /></label>
            <button className="btn pri" type="submit"><Send size={16} />Send Message</button>
            <p className="note" role="status">{msg}</p>
          </form>
        </div>
      </div>
    </section>
  );
};

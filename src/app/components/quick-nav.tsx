"use client";

import React from 'react';

const sections = [
  { id: 'top', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'clients', label: 'Clients' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'partners', label: 'Partners' },
  { id: 'contact', label: 'Contact' }
];

export function QuickNav() {
  const handleJump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  };

  return (
    <nav className="quick-nav" aria-label="Quick navigation">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} onClick={handleJump(s.id)}>
          {s.label}
        </a>
      ))}
      <button className="quick-nav-top" onClick={handleJump('top')} aria-label="Back to top">
        ↑
      </button>
    </nav>
  );
}

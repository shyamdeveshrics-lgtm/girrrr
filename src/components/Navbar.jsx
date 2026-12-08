import React from 'react';
import { Heart } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#story', label: 'Our Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#moments', label: 'Moments' },
  { href: '#letter', label: 'Letter' },
  { href: '#reasons', label: 'Reasons' },
  { href: '#countdown', label: 'Dec 18' },
];

export default function Navbar() {
  return (
    <header className="top-nav" role="navigation" aria-label="Main navigation">
      <a href="#top" className="nav-brand">
        <Heart size={18} fill="#c9647b" color="#c9647b" />
        <span>Dhaya ❤️</span>
      </a>

      <nav className="nav-links">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} className="nav-link">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
import { company } from '../config/company';

const serviceLinks = [
  { label: 'EV Charger Installation', to: '/ev-charger' },
  { label: 'Panel Upgrades', to: '/panel-upgrade' },
  { label: 'Electrical Repairs', to: '/troubleshooting' },
  { label: 'House Wiring', to: '/rewiring' },
  { label: 'Commercial Electrical', to: '/commercial' },
  { label: 'All Services', to: '/services' },
];

const exploreLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Service Areas', to: '/areas' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, anchor: string) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [location.pathname, navigate]);

  return (
    <footer className="bg-surface w-full rounded-t-none">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 w-full max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <Link to="/" aria-label={`${company.name} Home`}>
            <img
              src="/clear-logo-white.webp"
              alt={`${company.name} Logo`}
              className="h-14 w-auto object-contain mb-4"
              loading="lazy"
              width="250"
              height="60"
            />
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Calgary electrical work with clear communication, honest pricing, clean workmanship, and no subcontractors.
          </p>
          <div className="flex space-x-4">
            <a href={company.facebook} className="text-slate-400 hover:text-secondary transition-colors" aria-label="Facebook">
              <SocialIcon name="facebook" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-headline font-bold mb-6 text-xs uppercase tracking-widest">Solutions</h4>
          <ul className="space-y-4">
            {serviceLinks.slice(0, 3).map((link) => (
              <li key={link.label}>
                {'to' in link && link.to ? (
                  <Link to={link.to} className="text-slate-400 hover:text-white transition-transform duration-200 inline-block hover:translate-x-1 text-sm">
                    {link.label}
                  </Link>
                ) : (
                  <a href={`/#${link.anchor}`} onClick={(e) => handleAnchorClick(e, link.anchor!)} className="text-slate-400 hover:text-white transition-transform duration-200 inline-block hover:translate-x-1 text-sm">
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-headline font-bold mb-6 text-xs uppercase tracking-widest">Company</h4>
          <ul className="space-y-4">
            {exploreLinks.slice(0, 3).map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-slate-400 hover:text-white transition-transform duration-200 inline-block hover:translate-x-1 text-sm">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-headline font-bold mb-6 text-xs uppercase tracking-widest">Contact</h4>
          <div className="space-y-4 text-sm">
            <a href={company.phoneHref} className="block text-slate-400 hover:text-white transition-colors">
              {company.phoneText}
            </a>
            <a href={`mailto:${company.email}`} className="block text-slate-400 hover:text-white transition-colors break-all">
              {company.email}
            </a>
            <p className="text-slate-400">{company.hours}</p>
            <p className="text-slate-500 text-xs">{company.supportHours}</p>
          </div>
        </div>
      </div>

      <div className="px-8 py-8 bg-surface border-t border-white/5 text-center flex flex-col items-center">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-2">© {year} {company.name}. All rights reserved.</p>
        <p className="text-slate-500 text-xs">{company.fullAddress}</p>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'facebook':
      return (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    default:
      return null;
  }
}

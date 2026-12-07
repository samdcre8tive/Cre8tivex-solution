import { Link } from 'react-router-dom';
import { Mail, Phone, Twitter, Instagram, Facebook } from 'lucide-react';
import { CONTACT, LOGO, SOCIAL, SERVICES } from '@/data/site';

const SOCIAL_ICONS = { x: Twitter, instagram: Instagram, facebook: Facebook } as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_85%_10%,rgba(40,91,117,0.35),transparent_65%)]"
      />
      <div className="container-site relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand introduction */}
          <div className="md:col-span-5">
            <img
              src={LOGO.footer}
              alt="Cre8tiveX Solutions logo"
              className="h-14 w-auto"
              width="auto"
              height="56"
              loading="lazy"
            />
            <p className="mt-6 max-w-sm font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Your Creative, Digital &amp; Technology Solutions Partner
            </p>
            <p className="mt-3 font-body text-sm text-mist/70">
              Your Vision. <span className="text-teal-brand">Our Solutions.</span>
            </p>

            <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-widest text-white">Follow Us</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {SOCIAL.map((social) => {
                const Icon = SOCIAL_ICONS[social.platform as keyof typeof SOCIAL_ICONS];
                return (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-mist/70 transition-colors hover:text-teal-brand"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-teal-brand group-hover:text-teal-brand">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/" className="text-mist/70 transition-colors hover:text-teal-brand">Home</Link></li>
              <li><Link to="/about" className="text-mist/70 transition-colors hover:text-teal-brand">About</Link></li>
              <li><Link to="/#solutions" className="text-mist/70 transition-colors hover:text-teal-brand">Solutions</Link></li>
              <li><Link to="/contact" className="text-mist/70 transition-colors hover:text-teal-brand">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Solutions</h3>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/solutions/${s.slug}`}
                    className="text-mist/70 transition-colors hover:text-teal-brand"
                  >
                    <span className="mr-2 font-display text-xs text-teal-brand">{s.number}</span>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-display text-sm font-semibold uppercase tracking-widest text-white">Contact</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-mist/70">
              <a
                href={CONTACT.email.href}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-teal-brand"
              >
                <Mail className="h-4 w-4 text-teal-brand" />
                {CONTACT.email.value}
              </a>
              <a
                href={CONTACT.phone.href}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-teal-brand"
              >
                <Phone className="h-4 w-4 text-teal-brand" />
                {CONTACT.phone.value}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-mist/50 sm:flex-row sm:items-center">
          <p>&copy; {year} Cre8tiveX Solutions. All rights reserved.</p>
          <p className="font-display tracking-wide">Your Vision. Our Solutions.</p>
        </div>
      </div>
    </footer>
  );
}

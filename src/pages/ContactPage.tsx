import { CalendarClock, Mail, Phone, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CONTACT } from '@/data/site';import { useSeo } from '@/hooks/useSeo';

const METHODS = [
  {
    ...CONTACT.calendly,
    icon: CalendarClock,
    description: 'Schedule a conversation with our team to discuss your ideas, project requirements and how we can help.',
    href: CONTACT.calendly.href,
    external: true,
    ctaLabel: 'Schedule a Call',
  },
  {
    ...CONTACT.email,
    icon: Mail,
    description: 'Send us an email and we will pick it up from there.',
    href: CONTACT.email.href,
    external: false,
    ctaLabel: 'Connect',
  },
  {
    ...CONTACT.phone,
    icon: Phone,
    description: 'Give us a call to speak with our team.',
    href: CONTACT.phone.href,
    external: false,
    ctaLabel: 'Connect',
  },
];

export default function ContactPage() {
  useSeo(
    'Contact Us — Cre8tiveX Solutions',
    'Book a discovery call with Cre8tiveX Solutions or get in touch by email or phone. Your Vision. Our Solutions.'
  );

  return (
    <>
      <section className="relative overflow-hidden bg-hero-radial bg-navy min-h-[calc(100vh-5rem)] py-24 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_20%_90%,rgba(40,91,117,0.35),transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-brand/40 to-transparent"
        />

        <div className="container-site relative">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">Contact</p>
              <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let&rsquo;s Bring <span className="text-gradient-teal">Your Vision to Life.</span>
              </h1>
              <p className="mt-7 text-base leading-relaxed text-mist/75 md:text-lg">
                Whether you have a clearly defined project or just an idea you&rsquo;re exploring, we&rsquo;d love to
                hear from you. Choose your preferred way to connect with our team.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
            {METHODS.map((method, i) => (
              <Reveal key={method.label} delay={0.1 * i}>
                <a
                  href={method.href}
                  data-cursor="Connect"
                  target={method.external ? '_blank' : undefined}
                  rel={method.external ? 'noopener noreferrer' : undefined}
                  className="group flex h-full flex-col items-center rounded-3xl border border-white/10 bg-gradient-to-b from-navy-800/80 to-slateblue-dark/30 p-9 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-brand/50 hover:shadow-[0_20px_50px_-20px_rgba(36,184,166,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand"
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-brand/12 text-teal-brand transition-all duration-300 group-hover:bg-teal-brand group-hover:text-navy">
                    <method.icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 font-display text-xl font-semibold text-white">{method.label}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-mist/65">{method.description}</p>
                  <p className="mt-5 break-words font-body text-sm font-semibold text-teal-soft">{method.value}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-mist/50 transition-colors duration-300 group-hover:text-teal-brand">
                    {method.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>);
}

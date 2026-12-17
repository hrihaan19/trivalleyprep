import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const POINTS = ['Dublin, CA & Tri-Valley area', 'Online sessions available everywhere', 'Flexible scheduling around school', 'Free intro call — no obligation'];

const CITIES = [
  'Dublin, CA', 'Pleasanton, CA', 'San Ramon, CA', 'Livermore, CA',
  'Danville, CA', 'Alamo, CA', 'Castro Valley, CA', 'Fremont, CA', 'Walnut Creek, CA',
];

const FOOTER_COLS = [
  {
    title: 'Programs',
    links: [
      { label: 'Digital SAT', href: '#services' },
      { label: 'Integrated Math 1', href: '#services' },
      { label: 'Integrated Math 2', href: '#services' },
    ],
  },
  {
    title: 'Tri-Valley Prep',
    links: [
      { label: 'The Edge', href: '#edge' },
      { label: 'Process', href: '#process' },
      { label: 'Tutors', href: '#tutors' },
      { label: 'Reviews', href: '#testimonials' },
      { label: 'Book a call', href: '#contact' },
    ],
  },
];

export default function Contact() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  return (
    <>
      <div className="band" />
      <section id="contact" className="bg-tint pt-20 pb-24 lg:pb-28">
        <div className="page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
              className="lg:pt-10"
            >
              <h2 className="h-display mb-6">
                Book your session.<br /><span>Get started.</span>
              </h2>
              <p className="text-lg leading-[1.55] text-ink max-w-md mb-10">
                Start with a free 15-minute intro call. We'll map out where you are,
                where you need to be, and exactly how to close the gap.
              </p>

              <ul className="space-y-3.5">
                {POINTS.map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full bg-ink flex items-center justify-center flex-shrink-0">
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </span>
                    <span className="text-sm text-body">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.1 }}
              className="card-raised overflow-hidden"
            >
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/trivalleyprep26/intro-call?hide_gdpr_banner=1&background_color=ffffff&text_color=111117&primary_color=111117"
                style={{ minWidth: '320px', height: '700px' }}
              />
            </motion.div>
          </div>
        </div>
      </section>
      <div className="band" />

      {/* Footer — service areas stay visible for search */}
      <footer className="bg-white pt-20 pb-12">
        <div className="page">
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_1.2fr] gap-x-8 gap-y-12">
            {FOOTER_COLS.map(col => (
              <div key={col.title}>
                <p className="text-sm text-ink mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map(l => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-muted hover:text-ink transition-colors duration-200">{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 lg:col-span-1">
              <p className="text-sm text-ink mb-4">Serving the Tri-Valley &amp; East Bay</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {CITIES.map(city => (
                  <span key={city} className="text-sm text-muted">{city}</span>
                ))}
              </div>
            </div>

            <div className="col-span-2 lg:col-span-1 flex flex-col lg:items-end lg:text-right">
              <Logo />
              <p className="text-[19px] leading-7 text-ink mt-5 max-w-[260px]" style={{ letterSpacing: '-0.02em' }}>
                SAT tutoring &amp; math tutoring for Tri-Valley students.
              </p>
            </div>
          </div>

          <div className="mt-16 pt-6 border-t border-line flex flex-col md:flex-row md:items-start justify-between gap-4">
            <p className="text-xs text-muted max-w-xl leading-relaxed">
              SAT tutoring &amp; Integrated Math (IM1 / IM2) for high school and middle school students across the Tri-Valley. Summer cohorts, daily morning sessions, flexible attendance. Online sessions available everywhere.
            </p>
            <p className="text-xs text-muted whitespace-nowrap">© 2026 Tri-Valley Prep · Dublin, CA</p>
          </div>
        </div>
      </footer>
    </>
  );
}

import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    name: 'Rithvik J.', detail: 'Junior · Emerald High School',
    quote: "The Desmos strategies alone saved me minutes per section — time I used to leave on the table. Going from a 1180 to a 1540 felt impossible before this.",
    badge: '1180 → 1540', stars: 5,
  },
  {
    name: 'Veerraju A.', detail: 'Parent · Dublin, CA',
    quote: "My son's attitude toward test prep completely flipped. He went from dreading sessions to talking about what he'd learned. The scores followed.",
    badge: null, stars: 5,
  },
  {
    name: 'Priya S.', detail: 'Parent · San Ramon, CA',
    quote: "My daughter was really struggling with IM1 — we tried other tutors but nothing clicked. After the cohort she went from barely passing to finishing the semester with an A. The way they break down concepts actually makes sense.",
    badge: 'IM1 · C → A', stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24 lg:py-28">
      <div className="page">
        <motion.h2
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
          className="h-section mb-10"
        >
          What they say.<br /><span>Results.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card p-8 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-8 min-h-[28px]">
                <div className="flex gap-0.5" aria-label={`${t.stars} out of 5 stars`}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-ink" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {t.badge && <span className="pill">{t.badge}</span>}
              </div>

              <p className="text-lg leading-[1.45] text-ink flex-1 mb-8" style={{ letterSpacing: '-0.015em' }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="border-t border-line pt-5">
                <div className="text-sm font-medium text-ink">{t.name}</div>
                <div className="text-sm text-muted mt-0.5">{t.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-muted mt-8 text-center">
          Results shown are representative. Individual outcomes vary.
        </p>
      </div>
    </section>
  );
}

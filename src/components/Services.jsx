import { motion } from 'framer-motion';

const PROGRAMS = [
  {
    tag: 'SAT Prep',
    title: 'Digital SAT',
    subtitle: 'Math & Reading & Writing',
    features: [
      'Desmos graphing calculator strategy for SAT Math',
      'Digital SAT format, interface & timing strategy',
      'Reading comprehension — structure over summary',
      'Grammar & conventions by rule, not by feel',
      'Weekly full-length practice test reviews',
    ],
    note: 'Taught by tutors who scored 1500–1520 on the SAT.',
    highlight: true,
  },
  {
    tag: 'Integrated Math',
    title: 'Integrated Math 1',
    subtitle: 'Foundations & Problem Solving',
    features: [
      'Linear equations, inequalities & functions',
      'Geometry fundamentals and reasoning',
      'Statistics and data interpretation',
      'Real-world problem solving strategies',
      'Personalized pace — no one gets left behind',
    ],
    note: 'Open to any student currently in or preparing for IM1.',
  },
  {
    tag: 'Integrated Math',
    title: 'Integrated Math 2',
    subtitle: 'Algebra, Geometry & Beyond',
    features: [
      'Quadratic functions and polynomial operations',
      'Triangle theorems and circle geometry',
      'Probability and statistical reasoning',
      'Proofs, logic, and mathematical argumentation',
      'Bridges concepts toward advanced math',
    ],
    note: 'Open to any student currently in or preparing for IM2.',
  },
];

const COHORT_DETAILS = [
  { label: '3 Weeks', sub: 'per cohort' },
  { label: '10 hrs', sub: 'of instruction per cohort' },
  { label: 'Flexible', sub: 'join the sessions that work for you' },
  { label: 'Online', sub: 'accessible from anywhere' },
];

export default function Services() {
  return (
    <>
      <div className="band" />
      <section id="services" className="bg-tint pt-14 pb-24 lg:pb-28">
        <div className="page">
          {/* Cohort format stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 mb-24 text-center"
          >
            {COHORT_DETAILS.map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <span className="text-ink leading-none" style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.25rem)', letterSpacing: '-0.03em' }}>{item.label}</span>
                <span className="text-sm text-ink max-w-[180px]">{item.sub}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="mb-10 flex flex-wrap items-end justify-between gap-6"
          >
            <h2 className="h-section"><span>Summer programs.</span> What we offer.</h2>
            <p className="text-sm text-body max-w-sm leading-relaxed">
              SAT prep and Integrated Math cohorts built for any student who wants to get ahead this summer.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PROGRAMS.map((prog, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-raised p-7 flex flex-col"
              >
                <div className="flex items-center gap-2 mb-8">
                  <span className="pill">{prog.tag}</span>
                  {prog.highlight && (
                    <span className="inline-flex items-center rounded-full bg-ink text-white px-3 h-7 text-xs font-medium">Featured</span>
                  )}
                </div>
                <h3 className="h-card mb-1">{prog.title}</h3>
                <p className="text-sm text-muted mb-7">{prog.subtitle}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {prog.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <svg className="mt-[3px] w-4 h-4 text-ink flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm font-light leading-relaxed text-body">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line pt-5">
                  <p className="text-xs text-muted">{prog.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <div className="band" />
    </>
  );
}

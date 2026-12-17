import { motion } from 'framer-motion';

const CITIES = ['Dublin', 'Pleasanton', 'San Ramon', 'Livermore', 'Danville', 'Alamo', 'Castro Valley', 'Fremont', 'Walnut Creek'];

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function HeroVisual() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto lg:ml-auto lg:mr-0 flex flex-col gap-3 p-4 sm:block sm:p-0 sm:aspect-square">
      {/* soft wash behind the cards */}
      <div className="absolute inset-0 rounded-[28px]"
        style={{ background: 'radial-gradient(120% 90% at 20% 10%, #E4E6FB 0%, #EEF0FB 45%, rgba(248,249,252,0) 75%)' }} />

      {/* Score card */}
      <motion.div {...fade(0.35)} className="card-raised relative sm:absolute sm:left-[6%] sm:right-[12%] sm:top-[5%] p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="text-sm text-muted">SAT score</span>
          <span className="pill">+360 points</span>
        </div>
        <div className="flex items-baseline gap-3 text-ink" style={{ letterSpacing: '-0.03em' }}>
          <span className="text-2xl text-muted">1180</span>
          <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
          <span className="text-[52px] leading-none">1540</span>
        </div>
        <svg viewBox="0 0 320 90" className="w-full mt-5" fill="none" aria-hidden="true">
          <path d="M0 89.5H320M0 59.5H320M0 29.5H320" stroke="rgba(17,17,23,0.08)" />
          <path d="M4 78C50 74 70 66 108 60C150 53 168 44 206 34C246 23 270 16 316 8" stroke="#111117" strokeWidth="2" strokeLinecap="round" />
          <circle cx="4" cy="78" r="4" fill="#fff" stroke="#111117" strokeWidth="2" />
          <circle cx="316" cy="8" r="4" fill="#111117" />
        </svg>
        <p className="text-xs text-muted mt-4">Rithvik J. · Junior, Emerald High School</p>
      </motion.div>

      {/* Cohort card */}
      <motion.div {...fade(0.5)} className="card-raised relative sm:absolute sm:right-0 sm:bottom-0 sm:w-[56%] p-5">
        <p className="text-sm text-muted mb-3">Summer cohort</p>
        <ul className="space-y-2.5 text-sm text-ink">
          {['3 weeks per cohort', '10 hours of instruction', 'Online, flexible sessions'].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <span className="w-4 h-4 rounded-full bg-ink flex items-center justify-center flex-shrink-0">
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </span>
              {t}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Grade chip */}
      <motion.div {...fade(0.62)} className="card-raised relative sm:absolute sm:left-0 sm:bottom-[9%] px-5 py-4">
        <p className="text-xs text-muted mb-1">Integrated Math 1</p>
        <p className="text-[22px] leading-7 text-ink" style={{ letterSpacing: '-0.02em' }}>C → A</p>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative bg-tint pt-[72px]">
      <div className="px-6 lg:px-[60px] py-20 lg:py-0 lg:min-h-[678px] grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="max-w-[600px]">
          <motion.p {...fade(0.1)} className="pill mb-7">Dublin, CA · Tri-Valley Prep</motion.p>

          <motion.h1 {...fade(0.2)} className="h-display mb-6">
            Build your edge.<br />
            <span>Score higher.</span>
          </motion.h1>

          <motion.p {...fade(0.3)} className="text-lg md:text-[19px] leading-[1.55] text-ink max-w-[520px] mb-10">
            Expert SAT prep and Integrated Math tutoring for
            Tri-Valley students who want real results.
          </motion.p>

          <motion.div {...fade(0.4)} className="flex flex-wrap gap-2.5">
            <a href="#contact" className="btn-primary">Book a free intro call</a>
            <a href="#edge" className="btn-outline">See the edge</a>
          </motion.div>
        </div>

        <HeroVisual />
      </div>

      {/* Service-area strip */}
      <div className="bg-white border-t border-line">
        <div className="page py-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
          <span className="text-sm text-ink">Serving the Tri-Valley &amp; East Bay</span>
          {CITIES.map((c) => (
            <span key={c} className="text-sm text-muted">{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

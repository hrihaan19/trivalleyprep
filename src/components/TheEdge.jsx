import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

function CountUp({ to, duration = 2000 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = setInterval(() => {
      const p = Math.min((Date.now() - start) / duration, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p >= 1) clearInterval(tick);
    }, 16);
    return () => clearInterval(tick);
  }, [inView, to, duration]);
  return <span ref={ref}>{val}</span>;
}

const STATS = [
  {
    display: 'text', value: '1500+',
    sub: '800 in Math & English',
    label: 'All Tutors Scored',
    desc: "Every tutor on our team scored 1500 or higher on the SAT — with 800s across both Math and English sections. You're being coached by people who've mastered the full test.",
  },
  {
    display: 'text', value: 'Desmos', sub: '& Pattern Specialists',
    label: 'Strategy Mastery',
    desc: 'We weaponize Desmos for SAT Math and teach pattern recognition across every subject — so you learn to solve faster, not just harder.',
  },
  {
    display: 'text', value: 'IM1 & IM2',
    label: 'Integrated Math Cohorts',
    desc: 'Our 3-week Integrated Math cohorts give you 10 hours of focused instruction with flexible scheduling. Whether you\'re in IM1 or IM2, we build the foundations that make math click.',
  },
];

function StatCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card p-8 flex flex-col"
    >
      <div className="text-ink leading-none mb-3" style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.25rem)', letterSpacing: '-0.03em' }}>
        {stat.display === 'number' ? <CountUp to={stat.value} /> : stat.value}
      </div>
      <div className="text-sm text-muted min-h-[20px] mb-12">{stat.sub}</div>
      <h3 className="h-card mb-2">{stat.label}</h3>
      <p className="text-sm font-light leading-relaxed text-body">{stat.desc}</p>
    </motion.div>
  );
}

export default function TheEdge() {
  return (
    <section id="edge" className="bg-white py-24 lg:py-28">
      <div className="page">
        <motion.h2
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
          className="h-section mb-10 max-w-3xl"
        >
          The edge.<br /><span>Why it works.</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STATS.map((s, i) => <StatCard key={i} stat={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}

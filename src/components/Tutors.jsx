import { motion } from 'framer-motion';

const TUTORS = [
  {
    name: 'Hrihaan B.',
    role: 'SAT Math · Desmos Specialist',
    bio: 'Hi! I\'m Hrihaan, a rising Senior at Emerald High. I scored a 1520 on the SAT — including a perfect 800 on Math — and teach both SAT prep and Integrated Math, specializing in Desmos strategy and the problem-solving patterns that show up across both.',
    image: '/hrihaan.jpg',
    objectPosition: 'center 5%',
    scale: 1.2,
  },
  {
    name: 'Utkarsh V.',
    role: 'Reading & Writing',
    bio: 'Hi! I\'m Utkarsh, a rising Senior at Emerald High. I scored a 1500 on the SAT and specialize in Reading & Writing and Integrated Math. From evidence-based comprehension and grammar by rule, to IM coursework, I help students build skills that transfer across every class.',
    image: '/utkarsh.jpg',
  },
  {
    name: 'Atharva Y.',
    role: 'SAT Math & English',
    bio: 'Hey Tri-Valley! I\'m Atharva, a rising Senior at Dublin High. I scored a 1500 on the SAT — including an 800 in English — and teach SAT Math, English, and Integrated Math. Deep subject knowledge, personalized approach — I\'m committed to helping every student close the gap.',
    image: '/atharva.jpg',
    rotate: 90,
  },
  {
    name: 'Rishi N.',
    role: 'SAT Math & English',
    bio: 'Hey! I\'m Rishi, a rising Senior at Emerald High. I scored a 1500 on the SAT and love teaching both SAT Math & English and Integrated Math. I\'ve helped students gain 50–250 points on the SAT and level up in their math classes — and I\'m just getting started.',
    image: '/rishi.jpg',
    objectPosition: 'center 15%',
  },
];

export default function Tutors() {
  return (
    <>
      <div className="band" />
      <section id="tutors" className="bg-tint pt-20 pb-24 lg:pb-28">
        <div className="page">
          <motion.h2
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="h-section mb-10"
          >
            <span>Who teaches you.</span> The tutors.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TUTORS.map((tutor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-raised flex flex-col p-1.5"
              >
                <div className="relative w-full aspect-square bg-tint overflow-hidden rounded-md">
                  {tutor.image ? (
                    <img src={tutor.image} alt={tutor.name} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: tutor.objectPosition || 'center top', transform: [tutor.rotate ? `rotate(${tutor.rotate}deg)` : '', tutor.scale ? `scale(${tutor.scale})` : ''].filter(Boolean).join(' ') || undefined }} />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border border-line bg-white flex items-center justify-center">
                        <span className="text-2xl text-ink">{tutor.initials}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-4 pt-5 pb-5 flex flex-col flex-1">
                  <h3 className="h-card mb-1">{tutor.name}</h3>
                  <p className="text-sm text-muted mb-4">{tutor.role}</p>
                  <p className="text-sm font-light leading-relaxed text-body">{tutor.bio}</p>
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

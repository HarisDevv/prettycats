import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import { images } from '../data/images'

const cards = [
  {
    to: '/health',
    title: 'Wellness Atlas',
    desc: 'Know the signs, partner with your vet, and keep tails high.',
    emoji: '💗',
  },
  {
    to: '/emergency',
    title: 'Calm in Crisis',
    desc: 'Fast triage, virtual experts, and what to do before you drive.',
    emoji: '🛟',
  },
  {
    to: '/grooming',
    title: 'Silk & Sparkle',
    desc: 'Daily rhythms that make every coat camera-ready.',
    emoji: '✨',
  },
  {
    to: '/kitten-guide',
    title: 'Hour One Magic',
    desc: 'From 24 hours old—warmth, weight, and whisper-soft routines.',
    emoji: '🍼',
  },
  {
    to: '/boutique',
    title: 'Runway Paws',
    desc: 'Booties, bows, and brushes chosen for comfort first.',
    emoji: '👒',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function Home() {
  return (
    <div className="page page--home">
      <HeroBanner
        title="Where every whisker feels like spring."
        subtitle="A pastel universe for people who treat cats like art—grounded in real care, soft colors, and motion that feels like a purr."
        image={images.homeHero}
        imageAlt="Close-up of a relaxed cat stretching in warm light"
      />

      <section className="section split-panels">
        <motion.div
          className="panel panel--image"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <img
            src={images.homeSecondary}
            alt="Gentle portrait of a cat with bright eyes"
            loading="lazy"
          />
        </motion.div>
        <motion.div
          className="panel panel--text"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="section-title">Soft palette, serious science</h2>
          <p className="lede">
            Baby pink skies meet sage-and-seafoam accents so your eyes stay rested
            while you read about kidneys, coats, and tiny pink beans. Every page
            pairs dreamy photography with practical checklists.
          </p>
          <ul className="spark-list">
            <li>High-resolution Unsplash portraits for crisp, gallery vibes.</li>
            <li>Micro-animations that guide attention, never distract.</li>
            <li>Honest disclaimers: we celebrate cats, vets do the diagnosing.</li>
          </ul>
        </motion.div>
      </section>

      <section className="section">
        <motion.h2
          className="section-title center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Wander the six iconic rooms
        </motion.h2>
        <motion.div
          className="card-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {cards.map((c) => (
            <motion.article key={c.to} className="lift-card" variants={item}>
              <Link to={c.to} className="lift-card__link">
                <span className="lift-card__emoji" aria-hidden="true">
                  {c.emoji}
                </span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className="lift-card__cta">Float inside →</span>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </div>
  )
}

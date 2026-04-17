import { motion } from 'framer-motion'
import HeroBanner from '../components/HeroBanner'
import { images } from '../data/images'

const hours = [
  {
    range: '0–6 hours',
    tasks: [
      'Warmth first: heating pad on low beneath half the nest so kittens can crawl off.',
      'Stimulate potty: damp cotton ball gently on genitals after every feeding mimic.',
      'If with queen: observe latch every 2 hours; intervene if restless crying.',
    ],
  },
  {
    range: '6–24 hours',
    tasks: [
      'Weigh on a gram scale every 12 hours; expect tiny gains or stable weight.',
      'Kitten milk replacer only—never cow milk; follow label for dilution if required.',
      'Watch for dehydration: skin tent, sunken eyes—veterinary guidance immediately.',
    ],
  },
  {
    range: 'Day 2–7',
    tasks: [
      'Feed ~every 2–3 hours around the clock; burp lightly upright post-feed.',
      'Umbilical area should stay dry; redness or ooze needs a vet today.',
      'Begin gentle handling for 1–2 minutes to build trust and social neurons.',
    ],
  },
]

const kit = [
  'Digital gram scale',
  'Miracle nipple or syringe with controlled flow',
  'Snuggle Safe microwave disc or safe heat source with layers',
  'Unscented wipes + many washable microfiber rounds',
  'Notebook for weights, pee/poop tally, and vet contacts',
]

export default function KittenGuide() {
  return (
    <div className="page">
      <HeroBanner
        title="If your kitten is one day old—breathe, then warm."
        subtitle="Neonates are ribbons of heartbeat. This guide is a gentle checklist beside your veterinarian’s orders."
        image={images.kitten}
        imageAlt="Tiny kitten sleeping curled up safely"
        align="right"
      />

      <section className="section">
        <div className="guide-intro">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Golden rules</h2>
            <ul className="spark-list">
              <li>Hypothermia kills appetite—warm before you feed.</li>
              <li>Aspiration kills silently—feed belly-down, slow drops, pause for swallows.</li>
              <li>Orphans need a vet same-day to assess hydration and protocols.</li>
            </ul>
          </motion.div>
          <motion.aside
            className="checklist-card"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3>Nest-side kit</h3>
            <ul>
              {kit.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title center">Hourglass care map</h2>
        <div className="guide-blocks">
          {hours.map((block, i) => (
            <motion.article
              key={block.range}
              className="guide-block"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <header>{block.range}</header>
              <ul>
                {block.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}

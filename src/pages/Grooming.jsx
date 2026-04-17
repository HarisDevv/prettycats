import { motion } from 'framer-motion'
import HeroBanner from '../components/HeroBanner'
import { images } from '../data/images'

const dailyRhythm = [
  {
    time: 'Dawn stretch',
    detail: 'Interactive wand play for 8–12 minutes to mirror hunting bursts.',
  },
  {
    time: 'Breakfast puzzle',
    detail: 'Slow feeders or lick mats reduce scarf-and-barf and engage brains.',
  },
  {
    time: 'Midday zen',
    detail: 'Rotated window perches, cat TV for birds, or a quiet closet nest.',
  },
  {
    time: 'Twilight brush',
    detail: 'Silicone brush first, then comb; follow with treats and cheek scritches.',
  },
  {
    time: 'Lights-out ritual',
    detail: 'Same window for final scoop, fresh water, and a whispered goodnight.',
  },
]

const coatTips = [
  {
    title: 'Short coats',
    body: 'Weekly rubber brush + monthly nail check; dental wipes if paste is a no-go.',
  },
  {
    title: 'Medium coats',
    body: 'Twice-weekly slicker on flanks; watch armpits for tangles after zoomies.',
  },
  {
    title: 'Long & plush coats',
    body: 'Line-comb in layers from skin outward; sanitary trim by a pro if needed.',
  },
]

export default function Grooming() {
  return (
    <div className="page">
      <HeroBanner
        title="Grooming as a love language."
        subtitle="Daily rituals that smell like coconut shampoo, feel like cloud beds, and keep skin breathing easy."
        image={images.grooming}
        imageAlt="Orange tabby cat lounging comfortably indoors"
      />

      <section className="section split-panels split-panels--reverse">
        <motion.div
          className="panel panel--text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">A day that shimmers</h2>
          <p className="lede">
            Consistency beats intensity. Cats adore predictability; you get fewer
            hairballs, calmer vet visits, and Instagram-ready fluff without
            stressing sensitive whiskers.
          </p>
        </motion.div>
        <motion.div
          className="panel panel--image"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <img
            src={images.daily}
            alt="Cat exploring a bright living space"
            loading="lazy"
          />
        </motion.div>
      </section>

      <section className="section">
        <h2 className="section-title center">Daily rhythm cards</h2>
        <div className="timeline">
          {dailyRhythm.map((row, i) => (
            <motion.div
              key={row.time}
              className="timeline__row"
              initial={{ opacity: 0, x: i % 2 ? 28 : -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <span className="timeline__badge">{row.time}</span>
              <p>{row.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title center">Coat playbooks</h2>
        <div className="coat-grid">
          {coatTips.map((c) => (
            <motion.div
              key={c.title}
              className="coat-card"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

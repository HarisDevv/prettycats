import { motion } from 'framer-motion'
import HeroBanner from '../components/HeroBanner'
import { images } from '../data/images'
import { virtualVets } from '../data/vets'

const emergencies = [
  {
    title: 'Cannot urinate / straining with no output',
    action:
      'Especially male cats—this can be fatal within hours. Go to the nearest emergency hospital immediately.',
  },
  {
    title: 'Labored breathing or open-mouth breathing at rest',
    action:
      'Keep your cat calm in a oxygen-rich, cool environment and transport to emergency care; call ahead.',
  },
  {
    title: 'Non-stop seizures or seizure longer than 5 minutes',
    action:
      'Dark, quiet carrier; protect from stairs; emergency vet—time matters for brain safety.',
  },
  {
    title: 'Major trauma or fall from height',
    action:
      'Minimize movement, support the spine, avoid DIY pain meds (many are toxic to cats).',
  },
  {
    title: 'Known or suspected toxin (lilies, NSAIDs, ethylene glycol)',
    action:
      'Bring packaging; do not induce vomiting unless a vet instructs you—some caustics worsen with vomiting.',
  },
]

export default function Emergency() {
  return (
    <div className="page">
      <HeroBanner
        title="Emergency glow: fast, clear, kind."
        subtitle="When panic hits, pastels can still be precise. Pair these steps with your local ER and tele-triage."
        image={images.emergency}
        imageAlt="Attentive cat looking alert in soft indoor light"
      />

      <section className="section">
        <h2 className="section-title">First moves before you drive</h2>
        <ol className="emergency-steps">
          {emergencies.map((e, idx) => (
            <motion.li
              key={e.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <span className="step-num">{idx + 1}</span>
              <div>
                <strong>{e.title}</strong>
                <p>{e.action}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="section-title">Virtual expert circle</h2>
        <p className="lede narrow">
          Styled as a boutique care team—these profiles illustrate how tele-vet
          networks combine feline specialists with triage technology. In real
          life, choose platforms credentialed in your region and keep your
          primary clinic in the loop.
        </p>
        <div className="vet-grid">
          {virtualVets.map((v, i) => (
            <motion.article
              key={v.name}
              className="vet-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <div className="vet-avatar" aria-hidden="true">
                {v.avatar}
              </div>
              <h3>{v.name}</h3>
              <p className="vet-title">{v.title}</p>
              <p className="vet-focus">{v.focus}</p>
              <p className="vet-hours">{v.hours}</p>
              <button type="button" className="ghost-btn">
                Request a pastel consult (demo)
              </button>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}

import { motion } from 'framer-motion'
import HeroBanner from '../components/HeroBanner'
import { images } from '../data/images'
import { diseases } from '../data/health'

export default function Health() {
  return (
    <div className="page">
      <HeroBanner
        title="Wellness atlas for curious guardians."
        subtitle="Symptoms, supportive care, and the cures or therapies your veterinarian might consider—written to start the right conversation."
        image={images.health}
        imageAlt="Small kitten resting on a soft blanket"
        align="right"
      />

      <div className="disclaimer">
        <strong>Important:</strong> This table is educational only. Diagnosis and
        prescriptions require a licensed veterinarian who has examined your cat.
      </div>

      <section className="section">
        <div className="disease-grid">
          {diseases.map((d, i) => (
            <motion.article
              key={d.name}
              className="disease-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 4) * 0.05, duration: 0.45 }}
            >
              <h3>{d.name}</h3>
              <p className="label">Signs to watch</p>
              <p>{d.signs}</p>
              <p className="label">Care your vet may recommend</p>
              <p>{d.care}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}

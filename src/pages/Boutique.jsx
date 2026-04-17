import { motion } from 'framer-motion'
import HeroBanner from '../components/HeroBanner'
import { images } from '../data/images'
import { fashionItems, groomingItems } from '../data/products'

export default function Boutique() {
  return (
    <div className="page">
      <HeroBanner
        title="Boutique paws: comfort is couture."
        subtitle="Shoes, dresses, and brushes curated for short photo sessions, supervised struts, and zero shame if your cat says no thanks."
        image={images.boutique}
        imageAlt="Stylish cat posing with curious expression"
      />

      <section className="section">
        <h2 className="section-title center">Grooming vanity</h2>
        <div className="product-grid">
          {groomingItems.map((p, i) => (
            <motion.article
              key={p.name}
              className="product-card"
              initial={{ opacity: 0, rotate: -1.5, y: 18 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 120 }}
            >
              <h3>{p.name}</h3>
              <p className="product-use">{p.use}</p>
              <span className="pill">{p.vibe}</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title center">Runway closet</h2>
        <p className="lede narrow center">
          Fashion for cats should always be consent-based. If ears flatten or gait
          changes, remove the piece and reward calm naked zoomies instead.
        </p>
        <div className="fashion-grid">
          {fashionItems.map((f, i) => (
            <motion.div
              key={f.name}
              className="fashion-card"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="fashion-swatch" data-tone={f.tone} />
              <h3>{f.name}</h3>
              <p>{f.note}</p>
              <span className="tone-tag">{f.tone}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

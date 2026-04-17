import { motion } from 'framer-motion'

export default function HeroBanner({
  title,
  subtitle,
  image,
  imageAlt = 'Beautiful cat',
  align = 'left',
}) {
  return (
    <section className={`hero-banner hero-banner--${align}`}>
      <div className="hero-banner__copy">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {subtitle ? (
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
      <motion.div
        className="hero-banner__visual"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-frame">
          <img src={image} alt={imageAlt} loading="eager" decoding="async" />
          <span className="hero-shine" aria-hidden="true" />
        </div>
      </motion.div>
    </section>
  )
}

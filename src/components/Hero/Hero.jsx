import { motion } from 'framer-motion'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <span className={styles.tagline}>Cyberpunk Neobrutalist</span>
        <h1>Diseño tecnológico brutal con estilo neon.</h1>
        <p>Interfaces monocromáticas, grillas asimétricas y movimiento constante enfocado en resultados.</p>
        <motion.div
          className={styles.badge}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          Servicios IT disruptivos
        </motion.div>
      </motion.div>
      <motion.div
        className={styles.visual}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <div className={styles.frame}>
          <div className={styles.block} />
          <div className={styles.block} />
          <div className={styles.block} />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

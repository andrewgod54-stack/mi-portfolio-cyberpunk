import { motion } from 'framer-motion'
import services from '../../data/services'
import styles from './ServicesGrid.module.css'

function ServicesGrid() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.header}>
        <span>Servicios</span>
        <h2>Soluciones que combinan código, nube y diseño rupturista.</h2>
      </div>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <motion.article
            key={service.id}
            className={styles.card}
            style={{ borderColor: service.accent }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
          >
            <div className={styles.dot} style={{ background: service.accent }} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default ServicesGrid

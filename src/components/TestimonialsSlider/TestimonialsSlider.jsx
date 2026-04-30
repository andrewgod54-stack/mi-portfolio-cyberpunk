import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import testimonials from '../../data/testimonials'
import styles from './TestimonialsSlider.module.css'

function TestimonialsSlider() {
  const [current, setCurrent] = useState(0)

  const handlePrev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  const handleNext = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const testimonial = testimonials[current]

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span>Testimonios</span>
        <h2>Clientes que avalan el impacto del diseño y la tecnología.</h2>
      </div>
      <div className={styles.slider}>
        <button onClick={handlePrev} aria-label="Anterior">
          <FiChevronLeft size={22} />
        </button>
        <motion.article
          key={testimonial.id}
          className={styles.card}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <p>“{testimonial.quote}”</p>
          <div>
            <strong>{testimonial.author}</strong>
            <span>{testimonial.role}</span>
          </div>
        </motion.article>
        <button onClick={handleNext} aria-label="Siguiente">
          <FiChevronRight size={22} />
        </button>
      </div>
    </section>
  )
}

export default TestimonialsSlider

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import projects from '../../data/projects'
import styles from './ProjectsCarousel.module.css'

function ProjectsCarousel() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  const handlePrev = () => setActive((prev) => (prev - 1 + projects.length) % projects.length)
  const handleNext = () => setActive((prev) => (prev + 1) % projects.length)

  return (
    <section className={styles.section} id="projects">
      <div className={styles.top}>
        <div>
          <span>Proyectos destacados</span>
          <h2>Portafolio visual con ritmo y narrativa cyberpunk.</h2>
        </div>
        <div className={styles.controls}>
          <button onClick={handlePrev} aria-label="Anterior">
            <FiChevronLeft size={20} />
          </button>
          <button onClick={handleNext} aria-label="Siguiente">
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>
      <motion.div
        className={styles.card}
        key={project.id}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className={styles.preview} style={{ backgroundImage: `url(${project.image})` }} />
        <div className={styles.info}>
          <span>{project.subtitle}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ProjectsCarousel

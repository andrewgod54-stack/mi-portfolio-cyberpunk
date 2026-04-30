import { motion } from 'framer-motion'
import { SiReact, SiNodedotjs, SiPython, SiDocker, SiAmazonaws, SiGooglecloud } from 'react-icons/si'
import styles from './TechCloud.module.css'

const techLogos = [
  { label: 'React', Icon: SiReact, color: '#61dafb' },
  { label: 'Node', Icon: SiNodedotjs, color: '#8cc84b' },
  { label: 'Python', Icon: SiPython, color: '#ffd23f' },
  { label: 'Docker', Icon: SiDocker, color: '#0db7ed' },
  { label: 'AWS', Icon: SiAmazonaws, color: '#ff9900' },
  { label: 'GCP', Icon: SiGooglecloud, color: '#4285f4' }
]

function TechCloud() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span>Tecnologías</span>
        <h2>Nube de logos con movimiento flotante.</h2>
      </div>
      <div className={styles.cloud}>
        {techLogos.map((tech, index) => (
          <motion.div
            key={tech.label}
            className={styles.bubble}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: index * 0.2, ease: 'easeInOut' }}
            style={{ borderColor: tech.color }}
          >
            <tech.Icon size={28} color={tech.color} />
            <span>{tech.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default TechCloud

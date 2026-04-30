import { motion } from 'framer-motion'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import styles from './Navbar.module.css'

function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.header
      className={styles.navbar}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className={styles.brand}>
        <span>CYBER</span>
        <strong>BRUTAL</strong>
      </div>
      <nav className={styles.links}>
        <a href="#hero">Inicio</a>
        <a href="#services">Servicios</a>
        <a href="#projects">Proyectos</a>
        <a href="#contact">Contacto</a>
      </nav>
      <button className={styles.toggle} type="button" onClick={toggleTheme}>
        {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
        <span>{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
      </button>
    </motion.header>
  )
}

export default Navbar

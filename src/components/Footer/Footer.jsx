import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <p>© 2026 Cyberpunk Neobrutal Portfolio</p>
      </div>
      <div className={styles.links}>
        <a href="#hero">Inicio</a>
        <a href="#services">Servicios</a>
        <a href="#contact">Contacto</a>
      </div>
      <div className={styles.socials}>
        <a href="#" aria-label="Github">
          <FaGithub />
        </a>
        <a href="#" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="#" aria-label="Twitter">
          <FaTwitter />
        </a>
      </div>
    </footer>
  )
}

export default Footer

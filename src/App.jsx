import { ThemeProvider, useTheme } from './context/ThemeContext'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import ServicesGrid from './components/ServicesGrid/ServicesGrid'
import ProjectsCarousel from './components/ProjectsCarousel/ProjectsCarousel'
import TechCloud from './components/TechCloud/TechCloud'
import TestimonialsSlider from './components/TestimonialsSlider/TestimonialsSlider'
import ContactForm from './components/ContactForm/ContactForm'
import Footer from './components/Footer/Footer'
import styles from './App.module.css'

function AppContent() {
  const { theme } = useTheme()

  return (
    <div className={`${styles.app} ${theme === 'dark' ? styles.dark : styles.light}`}>
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <ServicesGrid />
        <ProjectsCarousel />
        <TechCloud />
        <TestimonialsSlider />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App

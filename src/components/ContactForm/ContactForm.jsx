import { useState } from 'react'
import { motion } from 'framer-motion'
import { useFormValidation } from '../../hooks/useFormValidation'
import styles from './ContactForm.module.css'

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const { values, errors, handleChange, handleSubmit } = useFormValidation({
    name: '',
    email: '',
    message: ''
  })

  const onSubmit = handleSubmit(() => {
    setSubmitted(true)
  })

  return (
    <section className={styles.section} id="contact">
      <div className={styles.header}>
        <span>Contacto</span>
        <h2>Conecta con el estudio que domina el caos tecnológico.</h2>
      </div>
      <div className={styles.body}>
        <motion.form className={styles.form} onSubmit={onSubmit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <label>
            Nombre
            <input name="name" value={values.name} onChange={handleChange} placeholder="Tu nombre" />
            {errors.name && <span>{errors.name}</span>}
          </label>
          <label>
            Email
            <input name="email" value={values.email} onChange={handleChange} placeholder="hola@tudominio.com" />
            {errors.email && <span>{errors.email}</span>}
          </label>
          <label>
            Mensaje
            <textarea name="message" value={values.message} onChange={handleChange} rows="5" placeholder="Describe tu proyecto..." />
            {errors.message && <span>{errors.message}</span>}
          </label>
          <button type="submit">Enviar solicitud</button>
          {submitted && <p className={styles.success}>Mensaje enviado. ¡Nos contactamos pronto!</p>}
        </motion.form>
        <div className={styles.mapWrapper}>
          <iframe
            title="Ubicación"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0864594788386!2d-122.41941508468148!3d37.77492977975944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064cea14c03%3A0x4f0037d29b3b7f1b!2sSan%20Francisco%2C%20CA!5e0!3m2!1ses!2sus!4v1700000000000"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default ContactForm

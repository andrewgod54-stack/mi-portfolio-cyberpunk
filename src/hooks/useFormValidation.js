import { useCallback, useState } from 'react'

export function useFormValidation(initialValues) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const validateField = useCallback((name, value) => {
    let error = ''

    if (!value.trim()) {
      error = 'Requerido.'
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value)) {
        error = 'Correo inválido.'
      }
    } else if (name === 'message' && value.trim().length < 10) {
      error = 'Mínimo 10 caracteres.'
    }

    setErrors((prev) => ({ ...prev, [name]: error }))
    return error
  }, [])

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target
      setValues((prev) => ({ ...prev, [name]: value }))
      validateField(name, value)
    },
    [validateField]
  )

  const handleSubmit = useCallback(
    (callback) =>
      (event) => {
        event.preventDefault()
        const validations = Object.entries(values).map(([name, value]) => validateField(name, value))
        const hasError = validations.some(Boolean)
        if (!hasError) {
          callback(values)
        }
      },
    [validateField, values]
  )

  return { values, errors, handleChange, handleSubmit }
}

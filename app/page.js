'use client'

import { useState } from 'react'
import styles from './page.module.css'

const TOOLS = [
  { num: '01', name: 'PlayPhrase', tag: 'Vocabulario en contexto', desc: 'Clips reales de series y películas para mostrar cómo se habla de verdad, no como aparece en los libros.' },
  { num: '02', name: 'LyricsTraining', tag: 'Warm-up', desc: 'Música + idioma = engagement asegurado. Los alumnos completan la letra mientras escuchan.' },
  { num: '03', name: 'Calendly', tag: 'Gestión', desc: 'Agenda clases de prueba sin perder tiempo en idas y vueltas por WhatsApp.' },
  { num: '04', name: 'Pinterest', tag: 'Ideas', desc: 'Worksheets listos, actividades visuales, juegos y dinámicas. Ideas infinitas en 30 segundos.' },
  { num: '05', name: 'Canva', tag: 'Diseño', desc: 'Materiales para tus alumnos, contenido para redes y PDFs profesionales. Sin saber diseño.' },
  { num: '06', name: 'YouGlish', tag: 'Pronunciación', desc: 'Videos de YouTube donde gente real pronuncia la palabra que buscás. Fonética en contexto real.' },
  { num: '07', name: 'LiveWorksheets', tag: 'Interactividad', desc: 'Convertís worksheets comunes en actividades online. El sistema corrige solo.' },
  { num: '08', name: 'Wordwall', tag: 'Gamificación', desc: 'Juegos rápidos: ruletas, tarjetas, crucigramas. Los alumnos adoran competir contra el reloj.' },
  { num: '09', name: 'Kahoot', tag: 'Repaso', desc: 'La clásica herramienta de gamificación. Para repasos y para cerrar una clase con energía.' },
]

export default function Home() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email || status === 'loading') return

    setStatus('loading')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      const data = await res.json()

      if (data.success) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className={styles.main}>

      {/* Fondo decorativo */}
      <div className={styles.bg}>
        <div className={styles.bgBlob1} />
        <div className={styles.bgBlob2} />
        <div className={styles.bgGrid} />
      </div>

      {/* Header */}
      <header className={styles.header}>
        <span className={styles.logo}>Langboost</span>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Recurso gratuito para profes de idiomas
        </div>

        <h1 className={styles.heroTitle}>
          9 herramientas que<br />
          <span className={styles.heroAccent}>todo profe de idiomas</span><br />
          debería usar
        </h1>

        <p className={styles.heroSub}>
          Las recopilamos después de 3 años trabajando con más de 500 profes.<br />
          No requieren experiencia técnica. Muchas son gratis. Y cambian la forma en que enseñás.
        </p>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>9</span>
            <span className={styles.statLabel}>Herramientas</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>500+</span>
            <span className={styles.statLabel}>Profes</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>3 años</span>
            <span className={styles.statLabel}>De experiencia</span>
          </div>
        </div>

        {/* Formulario */}
        <div className={styles.formWrap}>
          {status === 'success' ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>🎉</span>
              <p className={styles.successTitle}>¡Listo! Revisá tu mail.</p>
              <p className={styles.successSub}>Te mandamos el PDF ahora mismo a <strong>{email}</strong></p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="email"
                placeholder="Tu email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={styles.input}
                required
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                className={styles.btn}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <span className={styles.spinner} />
                ) : (
                  '📥 Quiero el PDF gratis'
                )}
              </button>
              {status === 'error' && (
                <p className={styles.errorMsg}>Algo salió mal. Intentá de nuevo.</p>
              )}
              <p className={styles.formNote}>Sin spam. Podés darte de baja cuando quieras.</p>
            </form>
          )}
        </div>
      </section>

      {/* Lista de herramientas */}
      <section className={styles.tools}>
        <p className={styles.toolsLabel}>Lo que vas a encontrar en el PDF</p>
        <div className={styles.toolsGrid}>
          {TOOLS.map((tool) => (
            <div key={tool.num} className={styles.toolCard}>
              <div className={styles.toolTop}>
                <span className={styles.toolNum}>{tool.num}</span>
                <span className={styles.toolTag}>{tool.tag}</span>
              </div>
              <h3 className={styles.toolName}>{tool.name}</h3>
              <p className={styles.toolDesc}>{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className={styles.cta}>
        <div className={styles.ctaCard}>
          <p className={styles.ctaEyebrow}>¿Querés ir más allá?</p>
          <h2 className={styles.ctaTitle}>Las herramientas son el 20%.</h2>
          <p className={styles.ctaSub}>
            El otro 80% es saber cómo usarlas para conseguir alumnos, estructurar tu oferta y dejar de vender por hora. En Langboost te mostramos cómo.
          </p>
          <a href="https://langboost.com" className={styles.ctaBtn} target="_blank" rel="noopener noreferrer">
            Entrá a Langboost →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <span className={styles.logo}>Langboost</span>
        <p className={styles.footerText}>© 2025 Langboost · Hecho para profes de idiomas</p>
      </footer>

    </main>
  )
}

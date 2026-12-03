import Link from "next/link";
import type { Metadata } from "next";
import SiteNavigation from "@/components/site-navigation";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Nuestra defensa | RutaSalud",
  description:
    "Posicionamiento, evidencia, hoja de ruta propuesta y límites de RutaSalud.",
};

const comparisonCriteria = [
  "Presupuesto",
  "Distancia",
  "Especialidad",
  "Horario",
  "Preferencia de profesional",
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#contenido">
        Saltar al contenido
      </a>

      <header className="site-header">
        <Link className="brand" href="/" aria-label="RutaSalud, comparar opciones">
          <span className="brand-mark" aria-hidden="true">
            +
          </span>
          <span>RutaSalud</span>
        </Link>
        <SiteNavigation />
      </header>

      <main className={styles.main} id="contenido">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>
            Defensa de producto · actualización Semana 17
          </p>
          <h1>Confianza antes que promesas</h1>
          <p className={styles.lead}>
            Qué problema abordamos, qué hace la demostración, qué evidencia
            tenemos y qué debemos validar antes de crecer.
          </p>
        </div>

        <div className={styles.deck}>
          <section className={styles.slide} aria-labelledby="need-title">
            <div className={styles.slideHeader}>
              <span className={styles.number} aria-hidden="true">
                01
              </span>
              <div>
                <p className={styles.slideLabel}>Necesidad · hipótesis</p>
                <h2 className={styles.slideTitle} id="need-title">
                  Encontrar una opción adecuada requiere información clara.
                </h2>
              </div>
            </div>
            <p className={styles.bodyCopy}>
              Para pacientes en México puede ser difícil comparar médicos por
              presupuesto, distancia, especialidad y horario cuando el precio o
              la disponibilidad no son confiables o están incompletos. RutaSalud
              busca hacer visibles las coincidencias y lo que aún falta
              confirmar; no afirma que esta necesidad esté medida en toda la
              población mexicana.
            </p>
            <div className={styles.note}>
              <strong>Señal de feedback previo:</strong> personas reportaron
              confusión sobre por qué seguían visibles opciones que no cumplían
              todos sus filtros y qué hacer cuando no había coincidencia
              completa.
            </div>
          </section>

          <section className={styles.slide} aria-labelledby="product-title">
            <div className={styles.slideHeader}>
              <span className={styles.number} aria-hidden="true">
                02
              </span>
              <div>
                <p className={styles.slideLabel}>Producto</p>
                <h2 className={styles.slideTitle} id="product-title">
                  Comparamos preferencias, no calidad clínica.
                </h2>
              </div>
            </div>
            <ul className={styles.criteria} aria-label="Criterios comparados">
              {comparisonCriteria.map((criterion) => (
                <li key={criterion}>{criterion}</li>
              ))}
            </ul>
            <div className={styles.statusGrid}>
              <div className={styles.statusCard}>
                <span className={`${styles.statusTag} ${styles.match}`}>
                  Coincidencia
                </span>
                <p>Cumple todos los filtros seleccionados.</p>
              </div>
              <div className={styles.statusCard}>
                <span className={`${styles.statusTag} ${styles.alternative}`}>
                  Alternativa
                </span>
                <p>Explica qué criterio no coincide o es desconocido.</p>
              </div>
            </div>
            <p className={styles.caveat}>
              Los perfiles de demostración son ficticios o simulados. No
              verificamos credenciales, precios ni disponibilidad en tiempo
              real, y no reservamos citas.
            </p>
          </section>

          <section className={styles.slide} aria-labelledby="users-title">
            <div className={styles.slideHeader}>
              <span className={styles.number} aria-hidden="true">
                03
              </span>
              <div>
                <p className={styles.slideLabel}>Usuarios · evidencia separada</p>
                <h2 className={styles.slideTitle} id="users-title">
                  Feedback de personas y pruebas mecánicas no son lo mismo.
                </h2>
              </div>
            </div>
            <div className={styles.evidenceGrid}>
              <article className={styles.evidenceCard}>
                <p className={styles.evidenceLabel}>Feedback de personas</p>
                <h3>Recuento de Semana 13 por reconciliar</h3>
                <p>
                  El Week 17 Brief informa cinco sesiones; el registro previo
                  enumera seis personas y tres desconocidas para el equipo. No
                  hay notas por sesión para conciliar esos recuentos. Una
                  persona regresó después; no es una persona nueva.
                </p>
                <p className={styles.evidenceLimit}>
                  Los reportes son suministrados por el equipo. No hay
                  observaciones independientes completas ni base para sumar
                  los grupos de Semana 13 y Semana 15.
                </p>
                <p>
                  Cinco personas anónimas de Semana 15 reportaron completar una
                  tarea; su traslape con grupos anteriores es desconocido.
                </p>
              </article>
              <article className={styles.evidenceCard}>
                <p className={styles.evidenceLabel}>Semana 16 · prueba mecánica</p>
                <h3>Resultado sintético: 1 + 3</h3>
                <p>
                  En una prueba local de producción (390 × 844), preferencias
                  sintéticas de $1,000 MXN, 5 km, tarde y mujer dieron una
                  coincidencia completa y tres alternativas; cuatro perfiles
                  quedaron etiquetados como ficticios.
                </p>
                <p>
                  A 320 y 390 px no hubo overflow horizontal y se pudo llegar al
                  botón y los resultados. <code>npm test</code>: 36/36; build
                  de producción: pasó.
                </p>
                <p className={styles.evidenceLimit}>
                  Es una comprobación de software con datos sintéticos, no una
                  prueba con pacientes.
                </p>
              </article>
            </div>
            <div className={styles.note}>
              <strong>Hipótesis 10:1, no resultado:</strong> existe una
              aspiración de reducir fricción, pero no hay una definición
              operativa, línea base, tiempos observados ni resultado 10×
              medido. No afirmamos que RutaSalud reduzca el tiempo de búsqueda
              o mejore resultados reales.
            </div>
          </section>

          <section className={styles.slide} aria-labelledby="price-title">
            <div className={styles.slideHeader}>
              <span className={styles.number} aria-hidden="true">
                04
              </span>
              <div>
                <p className={styles.slideLabel}>Precio · hipótesis no validadas</p>
                <h2 className={styles.slideTitle} id="price-title">
                  Pacientes gratis; valor inicial por validar con clínicas pequeñas.
                </h2>
              </div>
            </div>
            <div className={styles.priceGrid}>
              <div className={styles.priceCard}>
                <p>Pacientes</p>
                <strong>Gratis</strong>
                <span>Acceso a la comparación</span>
              </div>
              <div className={styles.priceCard}>
                <p>Starter · clínicas</p>
                <strong>$699</strong>
                <span>MXN por mes</span>
              </div>
              <div className={styles.priceCard}>
                <p>Advanced · clínicas</p>
                <strong>$1,299</strong>
                <span>MXN por mes</span>
              </div>
            </div>
            <div className={styles.note}>
              <strong>Prueba gratuita propuesta: un mes.</strong> Precios,
              prueba, conversión e ingresos son hipótesis comerciales; no son
              ventas ni disposición de pago validadas. El principal riesgo es
              que la clínica no perciba valor recurrente suficiente.
            </div>
          </section>

          <section className={styles.slide} aria-labelledby="next-title">
            <div className={styles.slideHeader}>
              <span className={styles.number} aria-hidden="true">
                05
              </span>
              <div>
                <p className={styles.slideLabel}>Siguiente paso</p>
                <h2 className={styles.slideTitle} id="next-title">
                  Validar valor recurrente sin erosionar la confianza.
                </h2>
              </div>
            </div>
            <p className={styles.bodyCopy}>
              La visión de RutaSalud es reducir incertidumbre con coincidencias
              explicables; el ahorro de tiempo y la efectividad real siguen sin
              probarse. Los perfiles actuales son sintéticos: todavía no hay
              verificación híbrida, disponibilidad confirmada ni reseñas
              verificadas.
            </p>
            <div className={styles.roadmap}>
              <h3>V2 · propuestas, no funciones disponibles</h3>
              <ol>
                <li>
                  Verificación híbrida de credenciales, precios y
                  disponibilidad con fuente y fecha de actualización.
                </li>
                <li>
                  Mejor coincidencia de preferencias y disponibilidad de citas
                  confirmada, para reducir resultados irrelevantes y dudas
                  sobre el siguiente paso.
                </li>
                <li>
                  Reseñas verificadas de pacientes vinculadas a evidencia de
                  asistencia.
                </li>
              </ol>
            </div>
            <div className={styles.note}>
              <strong>Próxima prueba propuesta:</strong> determinar si diez
              clínicas pequeñas mexicanas pueden mantener credenciales, precios
              y disponibilidad precisos con verificación híbrida. Medir por
              separado el costo de verificación y la disposición a pagar. La
              prueba aún no se ha realizado.
            </div>
            <div className={styles.privacyRisk}>
              <strong>Riesgo de privacidad pendiente</strong>
              <p>
                <code>/pricing</code> guarda nombres de escenarios y supuestos
                hipotéticos en <code>localStorage</code> del navegador, sin
                aislamiento por cuenta. La interfaz advierte no incluir datos
                personales, de pacientes ni clínicos. No guardes información
                identificable allí. La revisión de código/RLS no valida por
                completo la seguridad de producción.
              </p>
            </div>
            <p className={styles.shadowClause}>
              Cláusula sombra: el pago nunca influye en el orden de comparación
              ni convierte información no verificada en confirmada. Una
              coincidencia de preferencias no garantiza calidad clínica ni
              una cita confirmada. La privacidad del paciente tampoco se
              negocia.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

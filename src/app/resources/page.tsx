import Link from "next/link";
import type { Metadata } from "next";
import SiteNavigation from "@/components/site-navigation";
import styles from "../public-info.module.css";

export const metadata: Metadata = {
  title: "Documentación y herramientas | RutaSalud",
  description:
    "Guías públicas, biblioteca de prompts y bitácora histórica de build de RutaSalud.",
};

const promptTemplates = [
  {
    title: "Explicar una comparación",
    prompt:
      "Escribe una explicación breve en español de México sobre coincidencias, alternativas y datos desconocidos. Usa únicamente los datos proporcionados. Etiqueta los ejemplos sintéticos; no infieras calidad clínica, disponibilidad ni una cita confirmada.",
  },
  {
    title: "Revisar una afirmación",
    prompt:
      "Evalúa esta afirmación frente a la evidencia adjunta. Indica qué parte está respaldada y qué fuente falta. Rechaza afirmaciones generales de verificación, precio o disponibilidad si no hay evidencia trazable para cada caso. No publiques una afirmación no respaldada.",
  },
  {
    title: "Adaptar un mensaje para clínicas",
    prompt:
      "Adapta el mensaje para administradores de pequeñas clínicas en México. Conserva la identidad de RutaSalud, lenguaje transparente y etiquetas de evidencia. Habla de mantener información precisa y de visibilidad entre pacientes con preferencias compatibles, sin prometer resultados. Aclara que el pago no altera rankings y que las alertas requieren revisión humana o una fuente autorizada.",
  },
];

export default function ResourcesPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="RutaSalud, inicio">
          <span className="brand-mark" aria-hidden="true">
            +
          </span>
          <span>RutaSalud</span>
        </Link>
        <SiteNavigation />
      </header>

      <main className={styles.main} id="contenido">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Recursos públicos</p>
          <h1>Documentación y herramientas</h1>
          <p className={styles.lead}>
            Índice público de la demostración, plantillas reutilizables y
            resultados históricos de build. Los registros internos de
            investigación no se publican desde esta página.
          </p>
        </div>

        <section
          className={styles.section}
          id="documentation"
          aria-labelledby="documentation-title"
        >
          <h2 id="documentation-title">Documentación de producto</h2>
          <div className={styles.grid}>
            <article className={styles.card}>
              <h3>Conoce la demostración</h3>
              <p>
                Explica los perfiles de muestra, los estados de evidencia y los
                límites de la comparación.
              </p>
              <Link className={styles.resourceLink} href="/launch">
                Abrir la guía de demostración
              </Link>
            </article>
            <article className={styles.card}>
              <h3>Precios y simulador</h3>
              <p>
                Revisa las hipótesis de precio y prueba supuestos económicos
                sin interpretarlos como ahorro o ingreso real.
              </p>
              <Link className={styles.resourceLink} href="/pricing">
                Abrir precios y simulador
              </Link>
            </article>
            <article className={styles.card}>
              <h3>Defensa y próximos pasos</h3>
              <p>
                Resume el posicionamiento, la evidencia, la hoja de ruta
                propuesta, sus limitaciones y la cláusula sombra.
              </p>
              <Link className={styles.resourceLink} href="/about">
                Abrir Acerca de RutaSalud
              </Link>
            </article>
          </div>
        </section>

        <section
          className={styles.section}
          id="prompt-library"
          aria-labelledby="prompt-title"
        >
          <h2 id="prompt-title">Biblioteca de prompts</h2>
          <p>
            Plantillas de apoyo editorial; no son automatizaciones ni
            sustituyen verificación humana.
          </p>
          <div className={styles.grid}>
            {promptTemplates.map((template) => (
              <article className={styles.card} key={template.title}>
                <h3>{template.title}</h3>
                <pre className={styles.prompt}>
                  <code>{template.prompt}</code>
                </pre>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.section}
          id="build-log"
          aria-labelledby="build-title"
        >
          <h2 id="build-title">Bitácora de build</h2>
          <ul className={styles.logList}>
            <li>
              <strong>Semana 16 · registro local:</strong> el test log existente
              documenta 36 pruebas, lint y build de producción aprobados. No se
              repitieron aquí.
            </li>
            <li>
              <strong>Release Week 16:</strong> commit <code>d2d823f</code>{" "}
              enviado a <code>main</code>. El estado de despliegue Vercel no
              está verificado en el registro disponible.
            </li>
            <li>
              <strong>Semana 15 · histórico:</strong> el registro documenta
              pruebas, lint y build aprobados con Next.js 16.4.5 y verificación
              de esa publicación. No implica el estado actual del despliegue.
            </li>
          </ul>
          <p className={styles.notice}>
            Esta bitácora es un resumen estático de registros anteriores, no un
            monitor de builds o despliegues en vivo.
          </p>
        </section>
      </main>
    </div>
  );
}

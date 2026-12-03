import Link from "next/link";
import type { Metadata } from "next";
import SiteNavigation from "@/components/site-navigation";
import styles from "../public-info.module.css";

export const metadata: Metadata = {
  title: "Actividad documentada | RutaSalud",
  description:
    "Resumen histórico de reportes de actividad; no es analítica en vivo.",
};

export default function DashboardPage() {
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
          <p className={styles.eyebrow}>Resumen documentado · no es en vivo</p>
          <h1>Actividad reportada</h1>
          <p className={styles.lead}>
            Este resumen reúne reportes históricos. No es un panel de analítica,
            no registra visitas y no verifica de forma independiente la
            actividad de participantes.
          </p>
        </div>

        <section className={styles.grid} aria-label="Actividad reportada">
          <article className={styles.card}>
            <h2>Semana 13 · sesiones</h2>
            <p>
              El Week 17 Brief reporta cinco sesiones reales. El registro
              existente enumera seis personas, tres descritas explícitamente
              como desconocidas para el equipo. No hay identificadores ni notas
              de sesión para reconciliar sesiones con personas; el total único
              acumulado queda sin confirmar.
            </p>
          </article>
          <article className={styles.card}>
            <h2>Semana 15 · respuestas anónimas</h2>
            <p>
              Cinco personas respondieron, según el reporte del equipo. Las
              cinco describieron su finalización de tarea y su intención
              hipotética de hacer clic; el posible traslape con otros grupos no
              está establecido.
            </p>
          </article>
          <article className={styles.card}>
            <h2>Semana 15 · difusión reportada</h2>
            <p>
              El equipo reportó que compartió dos mensajes. No se cuenta con
              comprobación independiente de entrega, visitas o clics. La
              evidencia disponible sobre un mensaje no prueba la entrega de los
              demás.
            </p>
          </article>
          <article className={styles.card}>
            <h2>Personas sintéticas · separado</h2>
            <p>
              Los ejercicios de persona sintética y las pruebas mecánicas son
              evidencia de diseño o software, no usuarios, sesiones reales ni
              actividad de pacientes.
            </p>
          </article>
        </section>

        <section className={styles.section} aria-labelledby="unknown-title">
          <h2 id="unknown-title">Lo que no está verificado</h2>
          <div className={styles.grid}>
            <article className={styles.card}>
              <h3>Uso observado</h3>
              <p>
                No hay observaciones independientes de tareas humanas
                documentadas. La finalización de tareas disponible es
                autorreportada.
              </p>
            </article>
            <article className={styles.card}>
              <h3>Uso repetido</h3>
              <p>
                Se reportó el regreso de una persona de Semana 13; el total de
                sesiones repetidas y la retención no se pueden establecer.
              </p>
            </article>
            <article className={styles.card}>
              <h3>Disposición a pagar</h3>
              <p>
                No se documentan pagos ni compromisos ligados a un precio. La
                intención de hacer clic no demuestra disposición a pagar.
              </p>
            </article>
            <article className={styles.card}>
              <h3>Alcance de este panel</h3>
              <p>
                No se muestran nombres, datos de contacto ni datos clínicos. No
                se recopila actividad nueva desde esta página.
              </p>
            </article>
          </div>
        </section>

        <p className={styles.notice}>
          Las cifras son reportes documentales con límites explícitos; no son
          analítica en vivo ni un conteo consolidado de personas únicas.
        </p>
      </main>
    </div>
  );
}

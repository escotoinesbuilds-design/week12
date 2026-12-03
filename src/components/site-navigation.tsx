"use client";

import Link from "next/link";

export default function SiteNavigation() {
  return (
    <nav className="site-navigation" aria-label="Navegación principal">
      <div className="site-navigation-primary">
        <Link href="/">Inicio</Link>
        <Link href="/#preferences-title">Comparar</Link>
        <Link href="/pricing">Precios y simulador</Link>
        <Link href="/about">Acerca de</Link>
      </div>
      <details className="site-navigation-more">
        <summary>Más</summary>
        <div className="site-navigation-menu">
          <Link href="/launch">Demo</Link>
          <Link href="/launch#como-funciona">Cómo funciona</Link>
          <Link href="/resources#documentation">Documentación</Link>
          <Link href="/resources#prompt-library">Biblioteca de prompts</Link>
          <Link href="/resources#build-log">Build log</Link>
          <Link href="/dashboard">Dashboard · actividad</Link>
          <Link href="/launch#piezas">Compartir guías</Link>
          <Link href="/launch#participacion">Registro y opt-in</Link>
        </div>
      </details>
    </nav>
  );
}

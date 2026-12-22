/**
 * recursos/nav-compartida.js
 * Barra de retorno, detección de categoría (3.1 - 3.5), aviso financiero (3.3)
 * y pie de página de transparencia para piezas dentro de /analisis/...
 */
(function () {
  const CATEGORIAS_META = {
    "3-1": {
      etiqueta: "3.1. Inteligencia Artificial, Ética y Futuro del Trabajo",
      esFinanzas: false
    },
    "3-2": {
      etiqueta: "3.2. Control Fiscal, Legalidad, Gestión Pública y GRC",
      esFinanzas: false
    },
    "3-3": {
      etiqueta: "3.3. Finanzas personales e Inversión",
      esFinanzas: true
    },
    "3-4": {
      etiqueta: "3.4. Mentalidad, Ideas y Reflexiones",
      esFinanzas: false
    },
    "3-5": {
      etiqueta: "3.5. Curiosidades y otros temas de interés (datos e historia)",
      esFinanzas: false
    }
  };

  function obtenerPrefijoRaiz() {
    const path = window.location.pathname.replace(/\\/g, "/");
    const idx = path.indexOf("/analisis/");
    if (idx === -1) return "../../";

    const resto = path.slice(idx + "/analisis/".length).replace(/^\/+|\/+$/g, "");
    if (!resto) return "../";

    const segmentos = resto.split("/");
    // Si está en analisis/3-1-xxx/archivo.html -> segmentos.length === 2 -> "../".repeat(3) === "../../../"
    // Si está en analisis/archivo.html -> segmentos.length === 1 -> "../".repeat(2) === "../../"
    return "../".repeat(segmentos.length + 1);
  }

  function detectarCategoria() {
    const path = window.location.pathname.toLowerCase();
    for (const codigo of Object.keys(CATEGORIAS_META)) {
      if (path.includes(`/analisis/${codigo}`) || path.includes(`/${codigo}-`)) {
        return { codigo, ...CATEGORIAS_META[codigo] };
      }
    }
    return null;
  }

  function inyectarEstilos() {
    if (document.getElementById("lbm-nav-styles")) return;
    const style = document.createElement("style");
    style.id = "lbm-nav-styles";
    style.textContent = `
      .lbm-top-bar {
        position: sticky;
        top: 0;
        z-index: 999;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.65rem;
        padding: 0.65rem 1.1rem;
        background: rgba(250, 249, 246, 0.94);
        backdrop-filter: blur(8px);
        border-bottom: 1px solid #e7e5e4;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 0.86rem;
        color: #1c1917;
      }
      .lbm-top-left {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        flex-wrap: wrap;
      }
      .lbm-back-btn {
        color: #0f766e;
        text-decoration: none;
        font-weight: 700;
        white-space: nowrap;
      }
      .lbm-back-btn:hover {
        text-decoration: underline;
        color: #115e59;
      }
      .lbm-cat-pill {
        background: #f0fdfa;
        color: #0f766e;
        border: 1px solid #ccfbf1;
        padding: 0.15rem 0.55rem;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 600;
      }
      .lbm-top-right a {
        color: #57534e;
        text-decoration: none;
        font-weight: 500;
      }
      .lbm-top-right a:hover {
        color: #0f766e;
      }
      .lbm-finance-banner {
        max-width: 960px;
        margin: 1.25rem auto 0;
        padding: 0.85rem 1.1rem;
        background: #fffbeb;
        border: 1px solid #f59e0b;
        border-left: 4px solid #d97706;
        border-radius: 8px;
        color: #78350f;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 0.86rem;
        line-height: 1.5;
      }
      .lbm-shared-footer {
        max-width: 960px;
        margin: 3rem auto 1.5rem;
        padding: 1.15rem 0.5rem 0;
        border-top: 1px solid #e7e5e4;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.75rem;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 0.82rem;
        color: #57534e;
      }
      .lbm-shared-footer a {
        color: #0f766e;
        text-decoration: none;
        font-weight: 600;
      }
      .lbm-shared-footer a:hover {
        text-decoration: underline;
      }
      @media print {
        .lbm-top-bar { display: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function montarComponentes() {
    inyectarEstilos();

    const prefix = obtenerPrefijoRaiz();
    const indexUrl = `${prefix}index.html`;
    const sobreMiUrl = `${prefix}sobre-mi.html`;
    const catInfo = detectarCategoria();

    // 1. Barra superior de retorno
    if (!document.getElementById("lbm-top-bar")) {
      const topBar = document.createElement("nav");
      topBar.id = "lbm-top-bar";
      topBar.className = "lbm-top-bar";
      topBar.setAttribute("aria-label", "Navegación del archivo");

      const catBadgeHtml = catInfo
        ? `<span class="lbm-cat-pill">${catInfo.etiqueta}</span>`
        : "";

      topBar.innerHTML = `
        <div class="lbm-top-left">
          <a href="${indexUrl}" class="lbm-back-btn">← Volver al Índice</a>
          ${catBadgeHtml}
        </div>
        <div class="lbm-top-right">
          <a href="${sobreMiUrl}">Sobre Mí + Contacto</a>
        </div>
      `;
      document.body.prepend(topBar);
    }

    // 2. Nota aclaratoria obligatoria si corresponde a Finanzas (3.3)
    const esFinanzasPorMeta =
      (catInfo && catInfo.esFinanzas) ||
      document.body.dataset.categoria === "3.3" ||
      document.body.dataset.finanzas === "true";

    if (esFinanzasPorMeta && !document.getElementById("lbm-finance-banner")) {
      const banner = document.createElement("aside");
      banner.id = "lbm-finance-banner";
      banner.className = "lbm-finance-banner";
      banner.setAttribute("role", "note");
      banner.innerHTML = `
        <strong>Nota aclaratoria (Finanzas personales e Inversión):</strong> Este contenido tiene fines estrictamente educativos, informativos y analíticos. No constituye asesoría financiera, tributaria ni recomendación personalizada de inversión.
      `;

      const topBar = document.getElementById("lbm-top-bar");
      if (topBar && topBar.nextSibling) {
        topBar.parentNode.insertBefore(banner, topBar.nextSibling);
      } else {
        document.body.prepend(banner);
      }
    }

    // 3. Pie de página compartido de transparencia y retorno
    if (!document.getElementById("lbm-shared-footer")) {
      const footer = document.createElement("footer");
      footer.id = "lbm-shared-footer";
      footer.className = "lbm-shared-footer";
      footer.innerHTML = `
        <span>Curaduría: Leonardo Briceño Moreno · Visualización asistida por IA bajo revisión humana.</span>
        <span><a href="${indexUrl}">← Volver al Índice</a> · <a href="${sobreMiUrl}">Contacto</a></span>
      `;
      document.body.appendChild(footer);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarComponentes);
  } else {
    montarComponentes();
  }
})();
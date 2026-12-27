export type Locale = "es" | "en";

export const SITE_COPY = {
  es: {
    skipToMain: "Saltar al contenido principal",
    brandAriaLabel: "Camba — Inicio",
    navAriaLabel: "Principal",
    menuLabel: "Menú",
    navLinks: [
      { label: "Servicios", href: "#servicios" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Cómo trabajamos", href: "#como-trabajamos" },
      { label: "Nosotros", href: "#nosotros" },
    ],
    ctaLabel: "Hablemos",
    langCode: "ES",
    langSwitchAriaLabel: "Cambiar idioma a inglés",
    langSwitchTitle: "Switch to English",
    hero: {
      slogan: "Soluciones integrales, impacto real",
      subtitle: "Marketing integral para empresas.",
    },
    contact: {
      eyebrow: "Contacto directo",
      title: "Hablemos de tu marca.",
      description:
        "Canales directos publicados en la presentación institucional de Camba.",
      closeAriaLabel: "Cerrar ventana de contacto",
      phoneLabel: "Teléfono",
      emailLabel: "Correo electrónico",
      locationLabel: "Ubicación",
      copyLabel: "Copiar",
      copiedLabel: "Copiado",
      copiedSuffix: "copiado al portapapeles.",
      copyErrorPrefix: "No se pudo copiar. Dato manual:",
      sourceNote:
        "Fuente: presentación institucional SOMOS CAMBA (p. 23). La sección completa de Contacto se incorporará en la siguiente etapa.",
    },
  },
  en: {
    skipToMain: "Skip to main content",
    brandAriaLabel: "Camba — Home",
    navAriaLabel: "Primary",
    menuLabel: "Menu",
    navLinks: [
      { label: "Services", href: "#servicios" },
      { label: "Projects", href: "#proyectos" },
      { label: "How we work", href: "#como-trabajamos" },
      { label: "About us", href: "#nosotros" },
    ],
    ctaLabel: "Let's talk",
    langCode: "EN",
    langSwitchAriaLabel: "Switch language to Spanish",
    langSwitchTitle: "Cambiar a español",
    hero: {
      slogan: "Integrated solutions, real impact",
      subtitle: "Full-service marketing for businesses.",
    },
    contact: {
      eyebrow: "Direct contact",
      title: "Let's talk about your brand.",
      description:
        "Direct channels published in Camba's institutional deck.",
      closeAriaLabel: "Close contact dialog",
      phoneLabel: "Phone",
      emailLabel: "Email",
      locationLabel: "Location",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copiedSuffix: "copied to clipboard.",
      copyErrorPrefix: "Could not copy. Manual value:",
      sourceNote:
        "Source: SOMOS CAMBA institutional deck (p. 23). The full Contact section will be added in the next stage.",
    },
  },
} as const;

export type SiteCopy = (typeof SITE_COPY)[Locale];

export const NAV_LINKS = SITE_COPY.es.navLinks;
export const INICIO_CONTENT = {
  ...SITE_COPY.es.hero,
  ctaLabel: SITE_COPY.es.ctaLabel,
} as const;

/**
 * Datos de contacto documentados en SOMOS_CAMBA.pdf (p. 23).
 * No se incluyen URLs de redes sociales hasta que el usuario confirme los enlaces oficiales.
 */
export const CAMBA_CONTACT = {
  address: "Belgrano 468 - Cañada Rosquín, Santa Fe",
  cityShort: "Cañada Rosquín, Santa Fe",
  phoneDisplay: "+54 3401 51-2854",
  phoneHref: "tel:+543401512854",
  email: "cambapublicidad@gmail.com",
  emailHref:
    "mailto:cambapublicidad@gmail.com?subject=Consulta%20web%20%E2%80%94%20Camba",
} as const;

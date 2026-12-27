export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Cómo trabajamos", href: "#como-trabajamos" },
  { label: "Nosotros", href: "#nosotros" },
] as const;

export const INICIO_CONTENT = {
  eyebrowWord: "Somos",
  subtitle:
    "Agencia de marketing integral para medianas y grandes empresas.",
  ctaLabel: "Hablemos",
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

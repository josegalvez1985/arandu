export type Language = "es" | "en";

export type LocalizedText = Record<Language, string>;

export const categories = [
  { id: "all", label: { es: "Todas", en: "All" } },
  { id: "music", label: { es: "Música", en: "Music" } },
  { id: "finance", label: { es: "Finanzas", en: "Finance" } },
  { id: "business", label: { es: "Empresas", en: "Business" } },
  { id: "automotive", label: { es: "Automotores", en: "Automotive" } },
  { id: "productivity", label: { es: "Productividad", en: "Productivity" } },
  { id: "other", label: { es: "Otras", en: "Other" } },
] as const;

export type CategoryFilter = (typeof categories)[number]["id"];
export type AppCategory = Exclude<CategoryFilter, "all">;
export type AppIcon = "music" | "finance" | "business" | "automotive" | "productivity" | "other";
export type AppTone = "blue" | "violet" | "cyan" | "amber" | "green" | "rose";

export type ScreenshotShape = "portrait" | "landscape";

export interface Screenshot {
  src: string;
  alt: LocalizedText;
}

export interface AppShowcase {
  title: LocalizedText;
  description: LocalizedText;
  points: readonly { title: LocalizedText; text: LocalizedText }[];
}

export interface DemoApp {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: AppCategory;
  platform: LocalizedText;
  playStoreUrl: string | null;
  websiteUrl: string | null;
  image?: string;
  /** Exactamente 4 capturas; la [0] es la portada. Archivos en public/proyectos/<id>/1..4.webp. */
  screenshots?: readonly [Screenshot, Screenshot, Screenshot, Screenshot];
  screenshotShape?: ScreenshotShape;
  /** Máximo uno; solo con isDemo false y screenshots. Se muestra en la vitrina #destacada. */
  featured?: boolean;
  /** Texto de la presentación (vitrina y modal). Sin esto: nombre + descripción, sin puntos. */
  showcase?: AppShowcase;
  isDemo: boolean;
  icon: AppIcon;
  tone: AppTone;
}

// Replace these clearly marked records with ARANDU's real applications when available.
// Adding records requires no layout changes; the catalog grid and filters consume this list.
export const demoApps: DemoApp[] = [
  {
    id: "setlist-tempo",
    name: { es: "SetList Tempo", en: "SetList Tempo" },
    description: {
      es: "Armá tu setlist y tocá el metrónomo de cada canción: BPM, compás y acentos.",
      en: "Live gig metronome: build your setlist with the BPM and time signature per song.",
    },
    category: "music",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.setlisttempo.expo",
    websiteUrl: null,
    image: "/proyectos/setlist-tempo.png",
    screenshotShape: "portrait",
    featured: true,
    showcase: {
      title: { es: "Cada canción de tu show, a su tempo.", en: "Every song in your set, at its own tempo." },
      description: {
        es: "SetList Tempo es el metrónomo para músicos que tocan en vivo. Armá tu lista de canciones, definí el BPM y el compás de cada una y tocá con el clic en el escenario.",
        en: "SetList Tempo is the metronome for musicians who play live. Build your song list, set the BPM and time signature for each one, and play along with the click.",
      },
      points: [
        {
          title: { es: "BPM por canción.", en: "BPM per song." },
          text: {
            es: "Ajustalo con los botones o marcalo tocando TAP.",
            en: "Adjust it with the buttons or tap it in with TAP.",
          },
        },
        {
          title: { es: "Compás y acentos.", en: "Time signature and accents." },
          text: {
            es: "Elegí el compás de cada tema. Tocá un pulso para silenciarlo, mantenelo para acentuarlo.",
            en: "Pick the time signature for each song. Tap a beat to mute it, hold it to accent it.",
          },
        },
        {
          title: { es: "Sincronía y tu color.", en: "Sync and your color." },
          text: {
            es: "Compensá el retraso del bip en milisegundos y elegí entre seis colores de tema, con modo oscuro.",
            en: "Offset the beep in milliseconds and choose from six theme colors, with dark mode.",
          },
        },
      ],
    },
    screenshots: [
      {
        src: "/proyectos/setlist-tempo/1.webp",
        alt: {
          es: "Pantalla principal de SetList Tempo en modo oscuro: una canción a 120 BPM en compás 4/4 con cuatro pulsos del metrónomo.",
          en: "SetList Tempo home screen in dark mode: a song at 120 BPM in 4/4 with four metronome beats.",
        },
      },
      {
        src: "/proyectos/setlist-tempo/2.webp",
        alt: {
          es: "Pantalla de inicio de sesión de SetList Tempo, con el ícono de la app.",
          en: "SetList Tempo sign-in screen, with the app icon.",
        },
      },
      {
        src: "/proyectos/setlist-tempo/3.webp",
        alt: {
          es: "Perfil de SetList Tempo: modo oscuro y selector de color del tema con seis opciones: Índigo, Violeta, Rosa, Ámbar, Esmeralda y Cielo.",
          en: "SetList Tempo profile: dark mode and a theme color picker with six options: Indigo, Violet, Pink, Amber, Emerald and Sky.",
        },
      },
      {
        src: "/proyectos/setlist-tempo/4.webp",
        alt: {
          es: "Ajustes de SetList Tempo: seguridad, ayuda y opciones de cuenta, como cerrar sesión.",
          en: "SetList Tempo settings: security, help and account options, such as signing out.",
        },
      },
    ],
    isDemo: false,
    icon: "music",
    tone: "green",
  },
  {
    id: "tusolo",
    name: { es: "TuSolo", en: "TuSolo" },
    description: {
      es: "Tablaturas de guitarra desde un enlace: solos, acordes y letra sincronizada.",
      en: "Guitar tabs from a song link: solo notes, chords and synced lyrics on your phone.",
    },
    category: "music",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    image: "/proyectos/tusolo.png",
    screenshotShape: "portrait",
    showcase: {
      title: { es: "Del enlace al solo, nota por nota.", en: "From a link to the solo, note by note." },
      description: {
        es: "Pegás el enlace de un video de YouTube, elegís el fragmento y TuSolo convierte el solo en una tablatura de guitarra o bajo, sincronizada con la canción. Detecta acordes y notas en el teléfono, sin enviar el audio a ningún servidor.",
        en: "Paste a YouTube link, pick the passage, and TuSolo turns the solo into a guitar or bass tab synced with the song. It detects chords and notes on your phone, without sending the audio to any server.",
      },
      points: [
        {
          title: { es: "Elegí el pasaje.", en: "Pick the passage." },
          text: {
            es: "Pegás el enlace y analizás solo el tramo del solo con el selector de rango.",
            en: "Paste the link and analyze only the solo with the range selector.",
          },
        },
        {
          title: { es: "Guitarra y bajo a la vez.", en: "Guitar and bass at once." },
          text: {
            es: "La tablatura va sincronizada con la reproducción, con acordes y letra, y un loop A-B para practicar el pasaje difícil.",
            en: "The tab stays synced with playback, with chords and lyrics, plus an A-B loop to practice the tricky part.",
          },
        },
        {
          title: { es: "Análisis en tu teléfono.", en: "Analysis on your phone." },
          text: {
            es: "Las notas y los acordes se detectan en el dispositivo, sin enviar el audio. Guardás tus análisis recientes y tenés un asistente musical a mano.",
            en: "Notes and chords are detected on the device, without sending the audio. Your recent analyses are saved, and a music assistant is at hand.",
          },
        },
      ],
    },
    screenshots: [
      {
        src: "/proyectos/tusolo/1.webp",
        alt: {
          es: "Pantalla de inicio de TuSolo: el título «Toca el solo de cualquier canción», el campo para pegar el enlace de YouTube y tarjetas de Multi-instrumento, Selector de rango y Loop A-B.",
          en: "TuSolo home screen: the headline “Toca el solo de cualquier canción”, a field to paste a YouTube link, and cards for Multi-instrument, Range selector and A-B loop.",
        },
      },
      {
        src: "/proyectos/tusolo/2.webp",
        alt: {
          es: "Perfil de TuSolo: foto de perfil con los botones Cambiar foto y Quitar, y los campos de datos personales con el botón Guardar cambios.",
          en: "TuSolo profile: a profile photo with Change photo and Remove buttons, and the personal data fields with a Save changes button.",
        },
      },
      {
        src: "/proyectos/tusolo/3.webp",
        alt: {
          es: "Apariencia de TuSolo: modo claro u oscuro y seis temas de color (Esmeralda, Atardecer, Océano, Violeta, Rubí y Dorado), junto con el texto «Acerca de TuSolo».",
          en: "TuSolo appearance: light or dark mode and six color themes (Emerald, Sunset, Ocean, Violet, Ruby and Gold), next to the “About TuSolo” text.",
        },
      },
      {
        src: "/proyectos/tusolo/4.webp",
        alt: {
          es: "Pantalla de inicio de sesión de TuSolo: ícono de la app, campos de correo y contraseña, botón Iniciar sesión y acceso a Primeros pasos.",
          en: "TuSolo sign-in screen: the app icon, email and password fields, a Sign in button and a First steps shortcut.",
        },
      },
    ],
    isDemo: false,
    icon: "music",
    tone: "violet",
  },
  {
    id: "mi-sueldo",
    name: { es: "Mi Sueldo", en: "Mi Sueldo" },
    description: {
      es: "Controlá tus ingresos y gastos del mes y mirá cuánto te queda disponible.",
      en: "Track your monthly income and expenses and see how much you have left.",
    },
    category: "finance",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    image: "/proyectos/mi-sueldo.png",
    screenshotShape: "portrait",
    showcase: {
      title: {
        es: "Tu sueldo, bajo control todo el mes.",
        en: "Your paycheck, under control all month.",
      },
      description: {
        es: "Cargás tu sueldo y cada gasto, y Mi Sueldo te muestra cuánto te queda disponible en el mes. Navegás entre meses, deshacés al instante y ves a dónde se va la plata.",
        en: "Enter your paycheck and each expense, and Mi Sueldo shows how much you have left this month. Move between months, undo instantly and see where the money goes.",
      },
      points: [
        {
          title: { es: "Cuánto te queda, de un vistazo.", en: "What's left, at a glance." },
          text: {
            es: "El disponible se ve en grande, con el porcentaje gastado y un aviso si te pasaste.",
            en: "Your available balance is front and center, with the percentage spent and a warning if you overspend.",
          },
        },
        {
          title: { es: "Mirá a dónde se va la plata.", en: "See where the money goes." },
          text: {
            es: "Gráficos de dona, barras, bloques y evolución de los últimos seis meses, y un buscador por gasto, monto o fecha.",
            en: "Donut, bar, block and six-month trend charts, plus search by expense, amount or date.",
          },
        },
        {
          title: { es: "Tus datos, en todos tus dispositivos.", en: "Your data, on all your devices." },
          text: {
            es: "Se sincronizan en la nube con tu cuenta, la app sigue funcionando sin conexión y podés guardar una copia como archivo.",
            en: "They sync to the cloud with your account, the app keeps working offline, and you can save a backup file.",
          },
        },
      ],
    },
    screenshots: [
      {
        src: "/proyectos/mi-sueldo/1.webp",
        alt: {
          es: "Análisis de diciembre de 2026 en Mi Sueldo: gráfico de dona con los gastos del mes por descripción y selector de vista (Dona, Barras, Evolución y Bloques), con los montos ocultos.",
          en: "December 2026 analysis in Mi Sueldo: a donut chart of the month's expenses by description and a view selector (Donut, Bars, Trend and Blocks), with amounts hidden.",
        },
      },
      {
        src: "/proyectos/mi-sueldo/2.webp",
        alt: {
          es: "Pantalla principal de Mi Sueldo: formulario para agregar un gasto con monto y descripción, y la lista de gastos del mes, con nombres y montos ocultos.",
          en: "Mi Sueldo main screen: a form to add an expense with amount and description, and the month's expense list, with names and amounts hidden.",
        },
      },
      {
        src: "/proyectos/mi-sueldo/3.webp",
        alt: {
          es: "Ajustes de Mi Sueldo, pestaña Apariencia: selector de moneda, interruptor de modo oscuro y seis paletas de color (Violeta, Océano, Bosque, Atardecer, Vino y Grafito).",
          en: "Mi Sueldo settings, Appearance tab: currency selector, dark mode switch and six color palettes (Violet, Ocean, Forest, Sunset, Wine and Graphite).",
        },
      },
      {
        src: "/proyectos/mi-sueldo/4.webp",
        alt: {
          es: "Pantalla de acceso de Mi Sueldo: botón para entrar con huella, campos de correo y contraseña, y el botón Ingresar, con el correo oculto.",
          en: "Mi Sueldo sign-in screen: a fingerprint sign-in button, email and password fields, and the Sign in button, with the email hidden.",
        },
      },
    ],
    isDemo: false,
    icon: "finance",
    tone: "blue",
  },
  {
    id: "demo-music-01",
    name: { es: "Demo · Música 01", en: "Demo · Music 01" },
    description: {
      es: "Ejemplo de ficha para una experiencia digital de audio y música.",
      en: "Sample entry for a digital audio and music experience.",
    },
    category: "music",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "music",
    tone: "violet",
  },
  {
    id: "demo-finance-01",
    name: { es: "Demo · Finanzas 01", en: "Demo · Finance 01" },
    description: {
      es: "Ejemplo de ficha para una herramienta de control financiero personal.",
      en: "Sample entry for a personal finance management tool.",
    },
    category: "finance",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "finance",
    tone: "blue",
  },
  {
    id: "demo-business-01",
    name: { es: "Demo · Empresas 01", en: "Demo · Business 01" },
    description: {
      es: "Ejemplo de ficha para una solución de gestión y operación comercial.",
      en: "Sample entry for a business management and operations solution.",
    },
    category: "business",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "business",
    tone: "cyan",
  },
  {
    id: "demo-automotive-01",
    name: { es: "Demo · Automotores 01", en: "Demo · Automotive 01" },
    description: {
      es: "Ejemplo de ficha para una utilidad digital del sector automotor.",
      en: "Sample entry for a digital utility in the automotive sector.",
    },
    category: "automotive",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "automotive",
    tone: "amber",
  },
  {
    id: "demo-productivity-01",
    name: { es: "Demo · Productividad 01", en: "Demo · Productivity 01" },
    description: {
      es: "Ejemplo de ficha para una aplicación de organización de tareas.",
      en: "Sample entry for a task organization application.",
    },
    category: "productivity",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "productivity",
    tone: "green",
  },
  {
    id: "demo-other-01",
    name: { es: "Demo · Otras 01", en: "Demo · Other 01" },
    description: {
      es: "Ejemplo de ficha adaptable para una nueva idea o categoría digital.",
      en: "Adaptable sample entry for a new digital idea or category.",
    },
    category: "other",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "other",
    tone: "rose",
  },
  {
    id: "demo-music-02",
    name: { es: "Demo · Música 02", en: "Demo · Music 02" },
    description: {
      es: "Segundo ejemplo para comprobar el crecimiento flexible del catálogo.",
      en: "Second sample to demonstrate the catalog's flexible growth.",
    },
    category: "music",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "music",
    tone: "blue",
  },
  {
    id: "demo-business-02",
    name: { es: "Demo · Empresas 02", en: "Demo · Business 02" },
    description: {
      es: "Segundo ejemplo de una herramienta digital para organizaciones.",
      en: "Second sample of a digital tool for organizations.",
    },
    category: "business",
    platform: { es: "Android", en: "Android" },
    playStoreUrl: null,
    websiteUrl: null,
    isDemo: true,
    icon: "business",
    tone: "violet",
  },
];

export const services = [
  {
    id: "custom-software",
    number: "01",
    icon: "code",
    title: { es: "Desarrollo de software a medida", en: "Custom software development" },
    description: {
      es: "Sistemas diseñados alrededor de tus procesos, objetivos y forma de trabajar.",
      en: "Systems designed around your processes, goals and ways of working.",
    },
    features: [
      { es: "Sistemas de gestión empresarial", en: "Business management systems" },
      { es: "Aplicaciones administrativas", en: "Administrative applications" },
      { es: "Automatización de procesos", en: "Process automation" },
      { es: "Sistemas personalizados", en: "Custom-built systems" },
    ],
  },
  {
    id: "mobile-apps",
    number: "02",
    icon: "mobile",
    title: { es: "Aplicaciones móviles", en: "Mobile applications" },
    description: {
      es: "Experiencias móviles útiles, confiables y preparadas para evolucionar.",
      en: "Useful, reliable mobile experiences built to evolve.",
    },
    features: [
      { es: "Desarrollo Android", en: "Android development" },
      { es: "Aplicaciones multiplataforma", en: "Cross-platform applications" },
      { es: "Integración con servicios y APIs", en: "Service and API integration" },
      { es: "Publicación y mantenimiento", en: "Publishing and maintenance" },
    ],
  },
  {
    id: "web-platforms",
    number: "03",
    icon: "web",
    title: { es: "Sistemas y plataformas web", en: "Web systems and platforms" },
    description: {
      es: "Plataformas digitales claras, escalables y conectadas con tu operación.",
      en: "Clear, scalable digital platforms connected to your operations.",
    },
    features: [
      { es: "Portales y plataformas digitales", en: "Digital portals and platforms" },
      { es: "Aplicaciones web", en: "Web applications" },
      { es: "Paneles administrativos", en: "Admin dashboards" },
      { es: "Integraciones empresariales", en: "Business integrations" },
    ],
  },
  {
    id: "integration",
    number: "04",
    icon: "integration",
    title: { es: "Integración y consultoría tecnológica", en: "Technology integration and consulting" },
    description: {
      es: "Conectamos sistemas y convertimos desafíos técnicos en caminos concretos.",
      en: "We connect systems and turn technical challenges into concrete paths forward.",
    },
    features: [
      { es: "APIs REST", en: "REST APIs" },
      { es: "Integración de bases de datos", en: "Database integration" },
      { es: "Automatización", en: "Automation" },
      { es: "Modernización de sistemas existentes", en: "Legacy system modernization" },
    ],
  },
] as const;

export const brandValues = [
  {
    number: "01",
    title: { es: "Innovación", en: "Innovation" },
    description: {
      es: "Desarrollamos soluciones orientadas a necesidades reales.",
      en: "We develop solutions focused on real needs.",
    },
  },
  {
    number: "02",
    title: { es: "Calidad", en: "Quality" },
    description: {
      es: "Buscamos productos funcionales, eficientes y confiables.",
      en: "We pursue functional, efficient and reliable products.",
    },
  },
  {
    number: "03",
    title: { es: "Adaptabilidad", en: "Adaptability" },
    description: {
      es: "Tecnología diseñada según cada necesidad.",
      en: "Technology designed around each need.",
    },
  },
  {
    number: "04",
    title: { es: "Visión global", en: "Global vision" },
    description: {
      es: "Productos y servicios con proyección internacional.",
      en: "Products and services with an international outlook.",
    },
  },
] as const;

export const projectTypes = [
  { id: "mobile", label: { es: "Aplicación móvil", en: "Mobile application" } },
  { id: "business", label: { es: "Software empresarial", en: "Business software" } },
  { id: "web", label: { es: "Plataforma web", en: "Web platform" } },
  { id: "integration", label: { es: "Integración de sistemas", en: "Systems integration" } },
  { id: "consulting", label: { es: "Consultoría", en: "Consulting" } },
  { id: "other", label: { es: "Otro", en: "Other" } },
] as const;

// Add only verified official ARANDU profiles here, for example:
// { label: "LinkedIn", href: "https://www.linkedin.com/company/..." }
export const siteUrl = "https://www.arandupy.shop";

export const socialLinks: Array<{ label: string; href: string }> = [];

// Metadatos para Google y para al compartir el enlace (idioma por defecto del SSR: español).
export const seo = {
  siteName: "ARANDU",
  title: "ARANDU | Páginas web, apps y sistemas en Paraguay",
  description:
    "Desarrollamos páginas web, apps móviles y sistemas de gestión a medida para negocios de todos los rubros. Tecnología de calidad mundial hecha en Paraguay.",
  shareTitle: "ARANDU — Tecnología de calidad mundial, con alma paraguaya",
  shareDescription:
    "Páginas web, apps móviles y sistemas de gestión para todos los rubros. Hecho en Paraguay.",
  image: "/og-image.png",
  imageWidth: "1200",
  imageHeight: "630",
  imageAlt:
    "ARANDU: tecnología de calidad mundial, con alma paraguaya. Páginas web, apps móviles y sistemas de gestión. Hecho en Paraguay.",
  themeColor: "#0B1F4A",
  knowsAbout: ["Desarrollo de páginas web", "Desarrollo de apps móviles", "Sistemas de gestión a medida"],
} as const;

// WhatsApp de ARANDU en formato internacional sin "+" (ej. "5959XXXXXXXX").
// Reemplazar por el número real: mientras sea null no se muestra ningún botón de WhatsApp.
export const whatsappNumber: string | null = null;

export function buildWhatsappUrl(number: string | null): string | null {
  const digits = number?.replace(/\D/g, "") ?? "";
  return digits.length >= 8 ? `https://wa.me/${digits}` : null;
}

export function normalizeCategory(value: string | undefined): CategoryFilter {
  return categories.some((category) => category.id === value) ? (value as CategoryFilter) : "all";
}

/** Apps reales con capturas para la vitrina #destacada: la `featured` primero, el resto en orden. */
export function getShowcaseSlides(apps: readonly DemoApp[] = demoApps): DemoApp[] {
  const real = apps.filter((app) => !app.isDemo && app.screenshots);
  return [...real.filter((app) => app.featured), ...real.filter((app) => !app.featured)];
}

export function filterDemoApps(category: CategoryFilter): DemoApp[] {
  return category === "all" ? demoApps : demoApps.filter((app) => app.category === category);
}

export const copy = {
  es: {
    languageSwitch: "Cambiar a inglés",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    nav: {
      home: "Inicio",
      apps: "Aplicaciones",
      solutions: "Soluciones",
      about: "Nosotros",
      contact: "Contacto",
      cta: "Hablemos de tu proyecto",
    },
    hero: {
      greeting: "Tereguahẽ porã",
      greetingGloss: "Bienvenido a ARANDU",
      eyebrow: "HECHO EN PARAGUAY · PARA EL MUNDO",
      titleA: "Tecnología de calidad mundial,",
      titleAccent: "con alma paraguaya.",
      description:
        "Páginas web, aplicaciones móviles y sistemas de gestión a medida para negocios de todos los rubros. Hechos en Paraguay, con trato directo y pensados para crecer en cualquier lugar.",
      primaryCta: "Contanos tu proyecto",
      secondaryCta: "Ver aplicaciones",
      whatsappCta: "Escribinos por WhatsApp",
      capabilities: ["Páginas web", "Apps móviles", "Sistemas de gestión"],
      proof: "Producción nacional · Desarrollo propio",
      sealText: "HECHO EN PARAGUAY · ARANDU · ",
      visualTitle: "Ideas conectadas",
      visualSubtitle: "Tecnología con propósito",
      origin: "Origen · Paraguay",
      projection: "Proyección · Global",
      scroll: "Descubrí ARANDU",
      disciplines: ["Aplicaciones", "Software", "Plataformas", "Integraciones"],
    },
    apps: {
      eyebrow: "NUESTROS PRODUCTOS",
      title: "Tecnología que acompaña tu día a día.",
      description: "Creamos aplicaciones digitales para diferentes necesidades, actividades y sectores.",
      filtersLabel: "Filtrar por categoría",
      demoNotice: "Catálogo de demostración",
      demoText:
        "Algunas fichas son ejemplos editables marcados como DEMO: no representan aplicaciones publicadas ni contienen enlaces reales.",
      demoBadge: "DEMO",
      platform: "Plataforma",
      visitStore: "Visitar Google Play",
      visitWebsite: "Visitar sitio",
      pendingStore: "Google Play · pendiente",
      pendingHint: "El enlace se habilitará al cargar la aplicación real.",
      showAll: "Ver todas las aplicaciones",
      showLess: "Ver selección",
      empty: "No hay aplicaciones en esta categoría.",
      results: "aplicaciones",
      viewShowcase: "Ver presentación",
      viewScreenshots: "Ver capturas",
      screenshotsTitle: "Capturas de {name}",
      closeScreenshots: "Cerrar",
    },
    featured: {
      eyebrow: "NUESTRAS APPS",
      carouselRole: "carrusel",
      slideRole: "diapositiva",
      slideLabel: "{current} de {total}: {name}",
      controlsLabel: "Controles del carrusel",
      previous: "Anterior",
      next: "Siguiente",
      pause: "Pausar rotación automática",
      play: "Reanudar rotación automática",
      goTo: "Ir a {name}",
      counter: "{current} / {total}",
      cta: "Ver en Google Play",
      ctaNote: "Disponible para Android",
      newTab: "Se abre en una pestaña nueva",
      screenshotsLabel: "Capturas de",
    },
    solutions: {
      eyebrow: "SOLUCIONES TECNOLÓGICAS",
      title: "Soluciones digitales para empresas y personas.",
      description:
        "Cada sistema se teje con vos: escuchamos cómo trabajás y lo convertimos en software claro, escalable y a tu medida.",
      request: "Solicitar información",
    },
    why: {
      eyebrow: "POR QUÉ ARANDU",
      title: "Conocimiento que se convierte en tecnología.",
      description:
        "Arandu es una palabra guaraní: sabiduría, conocimiento. Es lo que ponemos en cada línea de código.",
    },
    identity: {
      eyebrow: "NUESTRA IDENTIDAD",
      title: "Nacimos en Paraguay. Creamos para el mundo.",
      descriptionA:
        "ARANDU nace de una palabra guaraní que significa sabiduría. Del ñandutí de Itauguá heredamos una idea: lo bueno se teje con paciencia, hilo por hilo.",
      descriptionB: "Somos una marca de origen paraguayo con una visión abierta al mundo.",
      nandutiNote:
        "Ñandutí: en guaraní, tela de araña. Encaje tejido a mano en Itauguá y transmitido de generación en generación.",
      location: "PARAGUAY · CORAZÓN DE SUDAMÉRICA",
      coordinates: "25.3° S · 57.6° O",
      local: "Raíces locales",
      global: "Visión global",
    },
    cta: {
      eyebrow: "EMPECEMOS A CONSTRUIR",
      title: "¿Tenés una idea? Hagámosla realidad.",
      description:
        "Si necesitás una aplicación, un sistema empresarial o una solución tecnológica, queremos conocer tu proyecto.",
      button: "Contactar con ARANDU",
    },
    contact: {
      eyebrow: "CONTACTO",
      title: "Conversemos sobre tu próximo proyecto.",
      description:
        "Contanos qué querés resolver y lo conversamos sin vueltas.",
      whatsappCta: "Escribinos por WhatsApp",
      whatsappNote: "Respondemos personalmente, sin bots.",
      pointOne: "Una necesidad concreta",
      pointOneText: "Una aplicación, un sistema, una integración o una nueva idea.",
      pointTwo: "Una solución a medida",
      pointTwoText: "Tecnología pensada según el contexto y los objetivos de cada proyecto.",
      frontendBadge: "FRONTEND PREPARADO PARA API",
      formNote: "El envío se activará al conectar la API REST. Actualmente no se envían ni almacenan datos.",
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "nombre@empresa.com",
      company: "Empresa (opcional)",
      companyPlaceholder: "Nombre de tu empresa",
      projectType: "Tipo de proyecto",
      projectPlaceholder: "Seleccioná una opción",
      message: "Mensaje",
      messagePlaceholder: "Contanos brevemente qué necesitás...",
      submit: "Preparar consulta",
      submitConnected: "Enviar consulta",
      sending: "Enviando...",
      readyTitle: "Los datos están listos.",
      readyText: "La validación funcionó. El mensaje no fue enviado porque la API todavía no está conectada.",
      sentTitle: "Aguyje. Consulta enviada.",
      sentText: "Recibimos correctamente la confirmación de la API.",
      errorTitle: "No se pudo enviar.",
      errorText: "Revisá tu conexión e intentá nuevamente. Tus datos siguen en el formulario.",
      validation: {
        name: "Ingresá al menos 2 caracteres.",
        email: "Ingresá un correo electrónico válido.",
        projectType: "Seleccioná el tipo de proyecto.",
        message: "Contanos un poco más: usá al menos 20 caracteres.",
      },
    },
    footer: {
      description:
        "Desarrollamos aplicaciones, productos digitales y soluciones de software para personas y organizaciones.",
      navigate: "Navegación",
      products: "Aplicaciones",
      services: "Servicios",
      contact: "Contacto",
      allApps: "Ver catálogo",
      mobile: "Aplicaciones móviles",
      software: "Software a medida",
      web: "Plataformas web",
      integration: "Integración y consultoría",
      startProject: "Iniciar un proyecto",
      institutional: "ARANDU — Tecnología creada en Paraguay para el mundo.",
      farewell: "Jajotopata",
      farewellGloss: "Hasta pronto",
      rights: "Todos los derechos reservados.",
      socialPending: "Canales oficiales próximamente.",
    },
  },
  en: {
    languageSwitch: "Switch to Spanish",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    nav: {
      home: "Home",
      apps: "Applications",
      solutions: "Solutions",
      about: "About us",
      contact: "Contact",
      cta: "Let's discuss your project",
    },
    hero: {
      greeting: "Tereguahẽ porã",
      greetingGloss: "Welcome to ARANDU",
      eyebrow: "MADE IN PARAGUAY · FOR THE WORLD",
      titleA: "World-class technology,",
      titleAccent: "with a Paraguayan soul.",
      description:
        "Custom websites, mobile apps and management systems for businesses in every industry. Made in Paraguay, with direct personal service, built to grow anywhere.",
      primaryCta: "Tell us about your project",
      secondaryCta: "See applications",
      whatsappCta: "Message us on WhatsApp",
      capabilities: ["Websites", "Mobile apps", "Management systems"],
      proof: "National production · In-house development",
      sealText: "MADE IN PARAGUAY · ARANDU · ",
      visualTitle: "Connected ideas",
      visualSubtitle: "Technology with purpose",
      origin: "Origin · Paraguay",
      projection: "Outlook · Global",
      scroll: "Discover ARANDU",
      disciplines: ["Applications", "Software", "Platforms", "Integrations"],
    },
    apps: {
      eyebrow: "OUR PRODUCTS",
      title: "Technology that supports your everyday life.",
      description: "We create digital applications for different needs, activities and sectors.",
      filtersLabel: "Filter by category",
      demoNotice: "Demo catalog",
      demoText:
        "Some entries are editable examples marked DEMO: they do not represent published applications or contain real links.",
      demoBadge: "DEMO",
      platform: "Platform",
      visitStore: "Visit Google Play",
      visitWebsite: "Visit website",
      pendingStore: "Google Play · pending",
      pendingHint: "The link will be enabled when the real application is added.",
      showAll: "View all applications",
      showLess: "View selection",
      empty: "There are no applications in this category.",
      results: "applications",
      viewShowcase: "View showcase",
      viewScreenshots: "View screenshots",
      screenshotsTitle: "{name} screenshots",
      closeScreenshots: "Close",
    },
    featured: {
      eyebrow: "OUR APPS",
      carouselRole: "carousel",
      slideRole: "slide",
      slideLabel: "{current} of {total}: {name}",
      controlsLabel: "Carousel controls",
      previous: "Previous",
      next: "Next",
      pause: "Pause automatic rotation",
      play: "Resume automatic rotation",
      goTo: "Go to {name}",
      counter: "{current} / {total}",
      cta: "View on Google Play",
      ctaNote: "Available for Android",
      newTab: "Opens in a new tab",
      screenshotsLabel: "Screenshots of",
    },
    solutions: {
      eyebrow: "TECHNOLOGY SOLUTIONS",
      title: "Digital solutions for businesses and people.",
      description:
        "Every system is woven together with you: we listen to how you work and turn it into clear, scalable software built around you.",
      request: "Request information",
    },
    why: {
      eyebrow: "WHY ARANDU",
      title: "Knowledge turned into technology.",
      description:
        "Arandu is a Guaraní word meaning wisdom and knowledge. It is what we put into every line of code.",
    },
    identity: {
      eyebrow: "OUR IDENTITY",
      title: "Born in Paraguay. Creating for the world.",
      descriptionA:
        "ARANDU comes from a Guaraní word meaning wisdom. From the ñandutí lace of Itauguá we inherited one idea: good things are woven with patience, thread by thread.",
      descriptionB: "We are a Paraguayan-born brand with an open vision for the world.",
      nandutiNote:
        "Ñandutí: Guaraní for spider web. Hand-woven lace from Itauguá, passed down from generation to generation.",
      location: "PARAGUAY · HEART OF SOUTH AMERICA",
      coordinates: "25.3° S · 57.6° W",
      local: "Local roots",
      global: "Global vision",
    },
    cta: {
      eyebrow: "LET'S START BUILDING",
      title: "Have an idea? Let's make it real.",
      description:
        "If you need an application, a business system or a technology solution, we want to hear about your project.",
      button: "Contact ARANDU",
    },
    contact: {
      eyebrow: "CONTACT",
      title: "Let's talk about your next project.",
      description:
        "Tell us what you want to solve and we'll talk it through, no fuss.",
      whatsappCta: "Message us on WhatsApp",
      whatsappNote: "We reply personally, no bots.",
      pointOne: "A specific need",
      pointOneText: "An application, a system, an integration or a new idea.",
      pointTwo: "A tailored solution",
      pointTwoText: "Technology designed around each project's context and goals.",
      frontendBadge: "FRONTEND READY FOR API",
      formNote: "Submission will be enabled when the REST API is connected. No data is currently sent or stored.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email address",
      emailPlaceholder: "name@company.com",
      company: "Company (optional)",
      companyPlaceholder: "Your company name",
      projectType: "Project type",
      projectPlaceholder: "Select an option",
      message: "Message",
      messagePlaceholder: "Briefly tell us what you need...",
      submit: "Prepare enquiry",
      submitConnected: "Send enquiry",
      sending: "Sending...",
      readyTitle: "Your details are ready.",
      readyText: "Validation worked. The message was not sent because the API is not connected yet.",
      sentTitle: "Aguyje (thank you). Enquiry sent.",
      sentText: "We received a successful confirmation from the API.",
      errorTitle: "Could not send.",
      errorText: "Check your connection and try again. Your details are still in the form.",
      validation: {
        name: "Enter at least 2 characters.",
        email: "Enter a valid email address.",
        projectType: "Select a project type.",
        message: "Tell us a little more: use at least 20 characters.",
      },
    },
    footer: {
      description: "We develop applications, digital products and software solutions for people and organizations.",
      navigate: "Navigation",
      products: "Applications",
      services: "Services",
      contact: "Contact",
      allApps: "View catalog",
      mobile: "Mobile applications",
      software: "Custom software",
      web: "Web platforms",
      integration: "Integration and consulting",
      startProject: "Start a project",
      institutional: "ARANDU — Technology created in Paraguay for the world.",
      farewell: "Jajotopata",
      farewellGloss: "See you soon",
      rights: "All rights reserved.",
      socialPending: "Official channels coming soon.",
    },
  },
} as const;

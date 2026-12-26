export type Language = 'es' | 'en';

export interface NavLink {
  href: string;
  label: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
}

export interface Feature {
  title: string;
  description: string;
}

export interface CategoryItem {
  name: string;
  examples: string;
  scope: string;
  integration: string;
  modality: string;
  statusLabel?: string;
}

export interface CategoryCta {
  label: string;
  href: string;
}

export interface TierItem {
  name: string;
  tag?: string;
}

export interface ContactItem {
  label: string;
  email: string;
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'youtube';
  label: string;
  href: string;
}

export interface LocalizedContent {
  brandName: string;
  nav: { links: NavLink[] };
  hero: {
    eyebrow: string;
    title: string;
    edition: string;
    tagline: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraph: string;
    pullQuote: string;
  };
  brandPromise: {
    eyebrow: string;
    heading: string;
    blocks: Feature[];
  };
  categories: {
    eyebrow: string;
    heading: string;
    intro: {
      exclusivity: string;
      founderLabel: string;
      founderNote: string;
    };
    fieldLabels: {
      scope: string;
      integration: string;
      modality: string;
    };
    inquiry: {
      label: string;
      href: string;
    };
    customSlot: {
      title: string;
      body: string;
      ctas: CategoryCta[];
    };
    items: CategoryItem[];
  };
  tiers: {
    eyebrow: string;
    heading: string;
    note: string;
    items: TierItem[];
  };
  team: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    members: TeamMember[];
  };
  closingCta: {
    eyebrow: string;
    heading: string;
    message: string;
    meetingCallout: string;
    contactName: string;
    contactRole: string;
    button: string;
  };
  footer: {
    tagline: string;
    eyebrow: string;
    prompt: string;
    contactsTitle: string;
    contacts: ContactItem[];
    whatsapp: string;
    follow: string;
    copyright: string;
    credit: {
      prefix: string;
      connector: string;
    };
  };
  floatingCta: { label: string };
}

export const brand = {
  acronym: 'AVE',
} as const;

/**
 * Pre-filled WhatsApp sponsorship links. The phone number lives only inside
 * these hrefs — it is never rendered as visible text anywhere on the page.
 */
export const whatsappLinks: Record<Language, string> = {
  es: 'https://wa.me/593988463278?text=Hola%2C%20me%20interesa%20ser%20patrocinador%20de%20CIMA%3A%20Chimborazo%20con%20Aventuras%20en%20Ecuador.',
  en: 'https://wa.me/593988463278?text=Hi%2C%20I%27m%20interested%20in%20sponsoring%20CIMA%3A%20Chimborazo%20with%20Adventures%20in%20Ecuador.',
};

export const socialLinks: SocialLink[] = [
  {
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/adventuresinecuador',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/adventuresinecuador',
  },
  {
    platform: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@adventuresinecuador',
  },
];

export const menuLabels: Record<Language, { open: string; close: string }> = {
  es: { open: 'Abrir menú', close: 'Cerrar menú' },
  en: { open: 'Open menu', close: 'Close menu' },
};

export const keyArtCopy: Record<
  Language,
  {
    alt: string;
    caption: string;
    modalLabel: string;
    openLabel: string;
    closeLabel: string;
  }
> = {
  es: {
    alt: 'Arte oficial de CIMA: Chimborazo',
    caption: 'Arte oficial · Vista previa',
    modalLabel: 'CIMA: Chimborazo — Arte oficial / Vista previa',
    openLabel: 'Ampliar arte oficial',
    closeLabel: 'Cerrar vista previa',
  },
  en: {
    alt: 'Official key art for CIMA: Chimborazo',
    caption: 'Official Key Art · Preview',
    modalLabel: 'CIMA: Chimborazo — Key Art / Press Preview',
    openLabel: 'Enlarge official key art',
    closeLabel: 'Close preview',
  },
};

export const soundtrackCopy: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    cue: string;
    modalTitle: string;
    modalSubtitle: string;
    openLabel: string;
    closeLabel: string;
  }
> = {
  es: {
    eyebrow: 'Tema oficial',
    title: 'El Peso de la Cima',
    cue: 'Ver clip',
    modalTitle: 'El Peso de la Cima',
    modalSubtitle: 'AVE · Banda sonora oficial',
    openLabel: 'Reproducir el clip del tema El Peso de la Cima',
    closeLabel: 'Cerrar video',
  },
  en: {
    eyebrow: 'Official theme',
    title: 'El Peso de la Cima',
    cue: 'Watch clip',
    modalTitle: 'El Peso de la Cima',
    modalSubtitle: 'AVE · Official Soundtrack',
    openLabel: 'Play the El Peso de la Cima theme clip',
    closeLabel: 'Close video',
  },
};

export const content: Record<Language, LocalizedContent> = {
  es: {
    brandName: 'Aventuras en Ecuador',
    nav: {
      links: [
        { href: '#about', label: 'Concepto' },
        { href: '#categories', label: 'Categorías' },
        { href: '#team', label: 'Equipo' },
        { href: '#contact', label: 'Alianzas' },
      ],
    },
    hero: {
      eyebrow: 'Aventuras en Ecuador presenta',
      title: 'CIMA',
      edition: 'Chimborazo',
      tagline: 'Solo para quienes miran desde arriba',
      support:
        'Serie documental cinematográfica · 12 expediciones por la mágica provincia de Chimborazo.',
      primaryCta: 'Asegura tu categoría',
      secondaryCta: 'Explora el proyecto',
    },
    about: {
      eyebrow: 'El concepto',
      heading: 'No es publicidad, es historia.',
      paragraph:
        'CIMA es una serie documental de 12 expediciones reales por los paisajes más desafiantes y memorables de Chimborazo. Nacida bajo el sello de AVE, cada episodio documenta la montaña sin filtros, con narrativa cinematográfica y respeto por el territorio.',
      pullQuote:
        'Tu marca no va a salir en un banner, va a salir en la cima del mundo.',
    },
    brandPromise: {
      eyebrow: 'Promesa de marca',
      heading: 'Tu marca no sale en un banner. Camina la historia.',
      blocks: [
        {
          title: 'Integración Orgánica',
          description:
            'Tu marca vive dentro de la historia, nunca superpuesta. Presencia integrada que suma autenticidad a la narrativa.',
        },
        {
          title: 'Activos Reutilizables',
          description:
            'Entregamos piezas audiovisuales y fotográficas de calidad internacional que tu marca puede reutilizar en sus propios canales.',
        },
        {
          title: 'Exclusividad Total',
          description:
            'Una sola marca por categoría. Sin competidores dentro de tu segmento durante toda la temporada.',
        },
      ],
    },
    categories: {
      eyebrow: 'Exclusividad por categoría',
      heading: '9 categorías oficiales de auspicio',
      intro: {
        exclusivity:
          'Exclusividad estricta: una sola marca por categoría durante toda la temporada. Sin competidores dentro de tu segmento, desde el primer episodio hasta el cierre.',
        founderLabel: 'Nota del fundador',
        founderNote:
          'Comenzamos por la Nariz del Diablo, la primera de nuestras doce expediciones. Un lugar emblemático para abrir una historia que tu marca puede contar desde el primer episodio.',
      },
      fieldLabels: {
        scope: 'Alcance',
        integration: 'Integración orgánica',
        modality: 'Modalidad sugerida',
      },
      inquiry: {
        label: 'Consultar esta categoría',
        href: 'https://wa.me/593978975217?text=',
      },
      customSlot: {
        title: '¿Tu marca no está en estas nueve categorías?',
        body:
          'Existe un cupo único de Aliado Estratégico para marcas que quieren participar más allá de las categorías oficiales. Cuéntanos tu idea y diseñamos una alianza a tu medida.',
        ctas: [
          {
            label: 'Dirección General',
            href: 'https://wa.me/593988463278?text=Hola%2C%20mi%20marca%20no%20est%C3%A1%20en%20las%20nueve%20categor%C3%ADas.%20Me%20interesa%20la%20opci%C3%B3n%20de%20Aliado%20Estrat%C3%A9gico%20de%20CIMA%3A%20Chimborazo.',
          },
          {
            label: 'Dirección Comercial',
            href: 'https://wa.me/593978975217?text=Hola%2C%20mi%20marca%20no%20est%C3%A1%20en%20las%20nueve%20categor%C3%ADas.%20Me%20interesa%20la%20opci%C3%B3n%20de%20Aliado%20Estrat%C3%A9gico%20de%20CIMA%3A%20Chimborazo.',
          },
        ],
      },
      items: [
        {
          name: 'Indumentaria y Equipo Outdoor',
          examples: 'Chaquetas técnicas, calzado de montaña, mochilas, carpas y capas base.',
          scope:
            'Tu marca viste y equipa a la expedición de principio a fin: prendas técnicas, calzado, mochilas, carpas y capas base para el equipo y la ruta.',
          integration:
            'El equipo utiliza tus productos en pantalla durante toda la temporada, con menciones de producto y planos de uso real en cada episodio.',
          modality:
            'Auspicio de temporada o canje estructurado de equipamiento para las 12 expediciones.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Energía, Nutrición e Hidratación de Ruta',
          examples: 'Bebidas isotónicas, geles energéticos, suplementos y alimentos ligeros.',
          scope:
            'Tu marca alimenta e hidrata al equipo en movimiento: bebidas isotónicas, geles, suplementos y alimentos ligeros para la ruta.',
          integration:
            'Los productos aparecen en los descansos, las cumbres y los momentos clave, ligados al rendimiento real del equipo.',
          modality:
            'Suministro de temporada o canje estructurado con presencia en momentos de ruta.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Tecnología Portátil y Conectividad',
          examples: 'GPS satelital, cámaras de acción, teléfonos satelitales y power banks.',
          scope:
            'Tu tecnología mantiene a la expedición conectada y documentada: GPS satelital, cámaras, teléfonos satelitales y energía portátil.',
          integration:
            'Los dispositivos protagonizan la logística y la narrativa: geolocalización, comunicación y captura de la historia en vivo.',
          modality:
            'Auspicio de temporada o canje de equipos tecnológicos para la producción.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Transporte, Logística y Hospitalidad Local',
          examples: 'Transporte 4x4, hospedaje de montaña, equipaje y logística de ruta.',
          scope:
            'Tu operación mueve y aloja a la expedición por Chimborazo: transporte 4x4, hospedaje, equipaje y logística de cada etapa.',
          integration:
            'Tu marca aparece como el motor del viaje: traslados, campamentos y hospitalidad integrados a la historia.',
          modality:
            'Alianza de ruta con presencia en una o varias expediciones, o transporte de temporada.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Banca, Pagos Digitales y Finanzas Personales',
          examples: 'Tarjetas, billeteras digitales, seguros de viaje y soluciones fintech.',
          scope:
            'Tu marca acompaña la economía de la aventura: tarjetas, billeteras digitales, seguros de viaje y soluciones financieras.',
          integration:
            'Pagos, planificación y cobertura se integran de forma natural a los preparativos y al día a día de la ruta.',
          modality:
            'Auspicio oficial de categoría con activaciones financieras puntuales.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Salud, Protección y Cuidado Personal',
          examples: 'Botiquines, protección solar, repelente y cuidado de la piel.',
          scope:
            'Tu marca protege al equipo a gran altitud: botiquines, protección solar, repelente y cuidado personal.',
          integration:
            'El cuidado y la prevención aparecen como parte esencial de la preparación y la seguridad de cada salida.',
          modality:
            'Suministro de temporada o canje estructurado de productos de salud y cuidado.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Gastronomía, Cafeterías y Productos Locales',
          examples: 'Cafés de altura, chocolates, cocina local y productos de la provincia.',
          scope:
            'Tu marca da sabor a la experiencia: cafés, gastronomía local y productos de la provincia de Chimborazo.',
          integration:
            'Los sabores locales aterrizan en la narrativa: pausas de café, cocina de ruta y productos del territorio en pantalla.',
          modality:
            'Alianza de producto con presencia en episodios o activaciones gastronómicas.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Educación, Deportes y Bienestar Activo',
          examples: 'Academias deportivas, programas de entrenamiento, bienestar y formación outdoor.',
          scope:
            'Tu marca acompaña la preparación física y mental: academias, entrenamiento, bienestar y formación outdoor.',
          integration:
            'El entrenamiento y el bienestar se integran como parte del camino hacia cada cima y cada episodio.',
          modality:
            'Alianza educativa o deportiva con presencia recurrente en la temporada.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Inmobiliaria, Construcción y Desarrollo Territorial',
          examples: 'Proyectos inmobiliarios, construcción sostenible y desarrollo territorial en la provincia.',
          scope:
            'Tu marca representa el arraigo y el desarrollo: proyectos inmobiliarios, construcción y desarrollo territorial en Chimborazo.',
          integration:
            'El territorio y su transformación se cuentan como parte de la identidad de la serie y de la provincia.',
          modality:
            'Auspicio estratégico con narrativa de desarrollo territorial en la temporada.',
          statusLabel: 'Disponible',
        },
      ],
    },
    tiers: {
      eyebrow: 'Modelo de alianza',
      heading: '3 niveles de alianza',
      note: 'Sin precios fijos: cada propuesta se diseña a medida de tu marca y tus objetivos.',
      items: [
        { name: 'Auspiciante Principal', tag: 'Exclusivo de Temporada' },
        { name: 'Aliado de Expedición / Episodio', tag: '1 a 3 Episodios' },
        { name: 'Alianza Técnica / Canje Estructurado', tag: 'Equipo o Mixto' },
      ],
    },
    team: {
      eyebrow: 'El equipo',
      heading: 'Quienes lideran la expedición',
      subtitle:
        'Cinco áreas alineadas para hacer de esta primera edición un estándar cinematográfico y comercial.',
      members: [
        {
          name: 'Carlos Calderón',
          role: 'Director y Fundador',
          bio: 'Líder creativo de AVE. Dirige la visión narrativa de CIMA y la estrategia general de la serie.',
          photo: '/images/personas/gabo.jpeg',
        },
        {
          name: 'Napo',
          role: 'Director de Rutas',
          bio: 'Guía de montaña y profundo conocedor del territorio. Planifica y asegura cada una de las doce expediciones.',
          photo: '/images/personas/napo.jpeg',
        },
        {
          name: 'Estera',
          role: 'Directora de Marketing',
          bio: 'Construye el posicionamiento de la serie y conecta la marca con audiencias y aliados estratégicos.',
          photo: '/images/personas/estera.jpeg',
        },
        {
          name: 'Daría',
          role: 'Directora Comercial',
          bio: 'Lidera las alianzas y el modelo de auspicios de la primera edición de CIMA.',
          photo: '/images/personas/daria.jpeg',
        },
        {
          name: 'Oksana',
          role: 'Directora Financiera',
          bio: 'Garantiza la sostenibilidad y la transparencia financiera de cada etapa de producción.',
          photo: '/images/personas/oksana.jpeg',
        },
      ],
    },
    closingCta: {
      eyebrow: 'Cierre',
      heading: 'Asegura tu categoría antes de que iniciemos ruta.',
      message:
        'Agenda una reunión de 15 minutos y reserva la exclusividad de tu categoría antes de que el rodaje comience.',
      meetingCallout: 'Reunión de 15 minutos · Sin compromiso',
      contactName: 'Daría',
      contactRole: 'Directora Comercial',
      button: 'Hablar con Daría por WhatsApp',
    },
    footer: {
      tagline: 'Explora · Descubre · Vive',
      eyebrow: 'ALIANZAS',
      prompt: 'Asegura tu categoría antes de que iniciemos ruta.',
      contactsTitle: 'Contacto',
      contacts: [
        { label: 'Dirección', email: 'direccion@adventuresinecuador.com' },
        { label: 'Rutas', email: 'rutas@adventuresinecuador.com' },
        { label: 'Comercial', email: 'comercial@adventuresinecuador.com' },
        { label: 'Marketing', email: 'marketing@adventuresinecuador.com' },
        { label: 'Finanzas', email: 'finanzas@adventuresinecuador.com' },
      ],
      whatsapp: 'WhatsApp Business · Alianzas',
      follow: 'Síguenos',
      copyright: '© 2026 AVE · Adventures in Ecuador. Todos los derechos reservados.',
      credit: {
        prefix: 'Sitio desarrollado por',
        connector: 'la división de',
      },
    },
    floatingCta: {
      label: 'Sé Patrocinador',
    },
  },

  en: {
    brandName: 'Adventures in Ecuador',
    nav: {
      links: [
        { href: '#about', label: 'Concept' },
        { href: '#categories', label: 'Categories' },
        { href: '#team', label: 'Team' },
        { href: '#contact', label: 'Partnerships' },
      ],
    },
    hero: {
      eyebrow: 'Adventures in Ecuador presents',
      title: 'CIMA',
      edition: 'Chimborazo',
      tagline: 'Only for those who look from above',
      support:
        'Cinematic documentary series · 12 expeditions through the magical province of Chimborazo.',
      primaryCta: 'Secure your category',
      secondaryCta: 'Explore the project',
    },
    about: {
      eyebrow: 'The concept',
      heading: "It's not advertising, it's history.",
      paragraph:
        'CIMA is a documentary series of 12 real expeditions through the most challenging and memorable landscapes of Chimborazo. Born under the AVE brand, each episode documents the mountain unfiltered, with cinematic storytelling and respect for the territory.',
      pullQuote:
        "Your brand won't be on a banner, it will be at the summit of the world.",
    },
    brandPromise: {
      eyebrow: 'Brand promise',
      heading: "Your brand isn't on a banner. It walks the story.",
      blocks: [
        {
          title: 'Organic Integration',
          description:
            'Your brand lives inside the story, never pasted on top. Integrated presence that adds authenticity to the narrative.',
        },
        {
          title: 'Reusable Assets',
          description:
            'We deliver world-class photo and video assets your brand can reuse across its own channels.',
        },
        {
          title: 'Total Exclusivity',
          description:
            'One brand per category. No competitors within your segment for the entire season.',
        },
      ],
    },
    categories: {
      eyebrow: 'Category exclusivity',
      heading: '9 Official Sponsorship Categories',
      intro: {
        exclusivity:
          'Strict exclusivity: one brand per category for the entire season. No competitors within your segment, from the first episode to the finale.',
        founderLabel: "Founder's note",
        founderNote:
          "We begin with Nariz del Diablo (the Devil's Nose), the first of our twelve expeditions. An emblematic place to open a story your brand can tell from the very first episode.",
      },
      fieldLabels: {
        scope: 'Scope',
        integration: 'Organic integration',
        modality: 'Suggested format',
      },
      inquiry: {
        label: 'Inquire about this category',
        href: 'https://wa.me/593978975217?text=',
      },
      customSlot: {
        title: 'Is your brand not in these nine categories?',
        body:
          "There is a single Strategic Partner slot for brands that want to participate beyond the official categories. Tell us your idea and we'll design a partnership tailored to you.",
        ctas: [
          {
            label: 'General Management',
            href: 'https://wa.me/593988463278?text=Hi%2C%20my%20brand%20isn%27t%20in%20the%20nine%20categories.%20I%27m%20interested%20in%20the%20Strategic%20Partner%20option%20for%20CIMA%3A%20Chimborazo.',
          },
          {
            label: 'Commercial Management',
            href: 'https://wa.me/593978975217?text=Hi%2C%20my%20brand%20isn%27t%20in%20the%20nine%20categories.%20I%27m%20interested%20in%20the%20Strategic%20Partner%20option%20for%20CIMA%3A%20Chimborazo.',
          },
        ],
      },
      items: [
        {
          name: 'Outdoor Apparel & Gear',
          examples: 'Technical jackets, mountain footwear, backpacks, tents and base layers.',
          scope:
            'Your brand clothes and equips the expedition from start to finish: technical wear, footwear, backpacks, tents and base layers for the crew and the route.',
          integration:
            'The crew uses your products on screen all season long, with product mentions and real-use shots in every episode.',
          modality: 'Season sponsorship or a structured equipment barter for the 12 expeditions.',
          statusLabel: 'Available',
        },
        {
          name: 'Route Energy, Nutrition & Hydration',
          examples: 'Isotonic drinks, energy gels, supplements and lightweight nutrition.',
          scope:
            'Your brand fuels and hydrates the crew on the move: isotonic drinks, gels, supplements and lightweight food for the route.',
          integration:
            "Products appear at rest stops, summits and key moments, tied to the crew's real performance.",
          modality: 'Season supply or a structured barter with presence in route moments.',
          statusLabel: 'Available',
        },
        {
          name: 'Portable Tech & Connectivity',
          examples: 'Satellite GPS, action cameras, satellite phones and power banks.',
          scope:
            'Your technology keeps the expedition connected and documented: satellite GPS, cameras, satellite phones and portable power.',
          integration:
            'Devices drive the logistics and the narrative: geolocation, communication and live capture of the story.',
          modality: 'Season sponsorship or a tech-equipment barter for production.',
          statusLabel: 'Available',
        },
        {
          name: 'Local Transport, Logistics & Hospitality',
          examples: '4x4 transport, mountain lodging, luggage and route logistics.',
          scope:
            'Your operation moves and hosts the expedition across Chimborazo: 4x4 transport, lodging, luggage and logistics for every stage.',
          integration:
            'Your brand appears as the engine of the journey: transfers, camps and hospitality woven into the story.',
          modality: 'Route partnership across one or several expeditions, or season-wide transport.',
          statusLabel: 'Available',
        },
        {
          name: 'Banking, Digital Payments & Personal Finance',
          examples: 'Cards, digital wallets, travel insurance and fintech solutions.',
          scope:
            'Your brand powers the economy of the adventure: cards, digital wallets, travel insurance and financial solutions.',
          integration:
            'Payments, planning and coverage integrate naturally into the preparations and day-to-day of the route.',
          modality: 'Official category sponsorship with targeted financial activations.',
          statusLabel: 'Available',
        },
        {
          name: 'Health, Protection & Personal Care',
          examples: 'First-aid kits, sun protection, repellent and skincare.',
          scope:
            'Your brand protects the crew at high altitude: first-aid kits, sun protection, repellent and personal care.',
          integration:
            'Care and prevention appear as an essential part of the preparation and safety of every outing.',
          modality: 'Season supply or a structured barter of health and care products.',
          statusLabel: 'Available',
        },
        {
          name: 'Gastronomy, Cafés & Local Products',
          examples: 'High-altitude coffees, chocolates, local cuisine and regional products.',
          scope:
            'Your brand adds flavor to the experience: coffees, local gastronomy and products from the province of Chimborazo.',
          integration:
            'Local flavors land in the narrative: coffee breaks, route cuisine and regional products on screen.',
          modality: 'Product partnership with presence in episodes or gastronomic activations.',
          statusLabel: 'Available',
        },
        {
          name: 'Education, Sports & Active Wellness',
          examples: 'Sports academies, training programs, wellness and outdoor education.',
          scope:
            'Your brand supports physical and mental preparation: academies, training, wellness and outdoor education.',
          integration:
            'Training and wellness integrate as part of the path toward every summit and every episode.',
          modality: 'Educational or sports partnership with recurring presence across the season.',
          statusLabel: 'Available',
        },
        {
          name: 'Real Estate, Construction & Territorial Development',
          examples: 'Real estate projects, sustainable construction and territorial development in the province.',
          scope:
            'Your brand represents rootedness and development: real estate projects, construction and territorial development in Chimborazo.',
          integration:
            'The territory and its transformation are told as part of the identity of the series and the province.',
          modality: 'Strategic sponsorship with a territorial-development narrative across the season.',
          statusLabel: 'Available',
        },
      ],
    },
    tiers: {
      eyebrow: 'Partnership model',
      heading: '3 partnership tiers',
      note: 'No fixed prices: every proposal is tailored to your brand and goals.',
      items: [
        { name: 'Lead Season Sponsor', tag: 'Season Exclusive' },
        { name: 'Expedition / Episode Partner', tag: '1–3 Episodes' },
        { name: 'Technical Partner / Structured Barter', tag: 'Gear or Hybrid' },
      ],
    },
    team: {
      eyebrow: 'The team',
      heading: 'Those leading the expedition',
      subtitle:
        'Five areas aligned to make this first edition a cinematic and commercial standard.',
      members: [
        {
          name: 'Carlos Calderón',
          role: 'Director & Founder',
          bio: 'Creative lead of AVE. He steers the narrative vision of CIMA and the overall strategy of the series.',
          photo: '/images/personas/gabo.jpeg',
        },
        {
          name: 'Napo',
          role: 'Route Director',
          bio: 'Mountain guide with deep knowledge of the territory. He plans and secures each of the twelve expeditions.',
          photo: '/images/personas/napo.jpeg',
        },
        {
          name: 'Estera',
          role: 'Marketing Director',
          bio: 'She builds the positioning of the series and connects the brand with audiences and strategic partners.',
          photo: '/images/personas/estera.jpeg',
        },
        {
          name: 'Daría',
          role: 'Commercial Director',
          bio: "She leads the partnerships and the sponsorship model of CIMA's first edition.",
          photo: '/images/personas/daria.jpeg',
        },
        {
          name: 'Oksana',
          role: 'Financial Director',
          bio: 'She ensures the sustainability and financial transparency of every production stage.',
          photo: '/images/personas/oksana.jpeg',
        },
      ],
    },
    closingCta: {
      eyebrow: 'Next step',
      heading: 'Secure your category before we hit the trail.',
      message:
        'Book a 15-minute call and reserve category exclusivity before filming begins.',
      meetingCallout: '15-minute meeting · No commitment',
      contactName: 'Daría',
      contactRole: 'Commercial Director',
      button: 'Talk to Daría on WhatsApp',
    },
    footer: {
      tagline: 'Explore · Discover · Live',
      eyebrow: 'PARTNERSHIPS',
      prompt: 'Secure your category before we hit the trail.',
      contactsTitle: 'Contact',
      contacts: [
        { label: 'Management', email: 'direccion@adventuresinecuador.com' },
        { label: 'Routes', email: 'rutas@adventuresinecuador.com' },
        { label: 'Commercial', email: 'comercial@adventuresinecuador.com' },
        { label: 'Marketing', email: 'marketing@adventuresinecuador.com' },
        { label: 'Finance', email: 'finanzas@adventuresinecuador.com' },
      ],
      whatsapp: 'WhatsApp Business · Partnerships',
      follow: 'Follow us',
      copyright: '© 2026 AVE · Adventures in Ecuador. All rights reserved.',
      credit: {
        prefix: 'Website built by',
        connector: 'the division of',
      },
    },
    floatingCta: {
      label: 'Become a Sponsor',
    },
  },
};
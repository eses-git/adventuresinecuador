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
    noteLabel: string;
    productionNote: string;
  };
  brandPromise: {
    eyebrow: string;
    heading: string;
    blocks: Feature[];
  };
  categories: {
    eyebrow: string;
    heading: string;
    exclusivityNote: string;
    statusLabel: string;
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
      title: 'CIMA',
      edition: 'Chimborazo',
      tagline: '12 expediciones reales. Sin filtros. Sin maquillaje.',
      support:
        'Serie documental en primera persona por Chimborazo: terminales, buses, rutas reales y postproducción diferida.',
      primaryCta: 'Asegura tu categoría',
      secondaryCta: 'Explora el proyecto',
    },
    about: {
      eyebrow: 'El concepto',
      heading: 'No es publicidad. Es historia real.',
      paragraph:
        'Documental en primera persona que viaja como viaja el Ecuador real: sin vehículo propio, en buses interprovinciales, camionetas de carga y largas caminatas a pie, arrancando por la legendaria Nariz del Diablo. CIMA documenta la montaña desde adentro.',
      noteLabel: 'Nota de producción',
      productionNote:
        'Rodaje en campo con postproducción diferida: priorizamos seguridad, logística y una calidad cinematográfica de nivel internacional en cada una de las doce expediciones.',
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
      heading: '6 categorías exclusivas',
      exclusivityNote: 'Cupo único por categoría',
      statusLabel: 'Disponible',
      items: [
        {
          name: 'Indumentaria y Equipo Outdoor',
          examples: 'Chaquetas técnicas, calzado de montaña, mochilas, carpas y capas base.',
        },
        {
          name: 'Energía, Nutrición e Hidratación',
          examples: 'Bebidas isotónicas, geles energéticos, suplementos y alimentos ligeros.',
        },
        {
          name: 'Tecnología Portátil y Conectividad',
          examples: 'GPS satelital, cámaras de acción, teléfonos satelitales y power banks.',
        },
        {
          name: 'Transporte, Logística y Hospitalidad',
          examples: 'Transporte 4x4, hospedaje de montaña, equipaje y logística de ruta.',
        },
        {
          name: 'Banca, Pagos Digitales y Finanzas',
          examples: 'Tarjetas, billeteras digitales, seguros de viaje y soluciones fintech.',
        },
        {
          name: 'Salud y Protección Personal',
          examples: 'Botiquines, protección solar, repelente y cuidado de la piel.',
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
          role: 'Director Fundador & Protagonista',
          bio: 'Lidera la visión narrativa de CIMA y protagoniza la travesía.',
          photo: '/images/personas/gabo.jpeg',
        },
        {
          name: 'Napo',
          role: 'Director de Rutas & Segunda Cámara',
          bio: 'Diseña y asegura cada ruta sobre el terreno como segunda cámara.',
          photo: '/images/personas/napo.jpeg',
        },
        {
          name: 'Estera',
          role: 'Directora de Marketing & Edición',
          bio: 'Construye el posicionamiento y el acabado editorial de la serie.',
          photo: '/images/personas/estera.jpeg',
        },
        {
          name: 'Daría',
          role: 'Directora Comercial',
          bio: 'Lidera las alianzas y el modelo de auspicios de la primera edición.',
          photo: '/images/personas/daria.jpeg',
        },
        {
          name: 'Oksana',
          role: 'Directora Financiera',
          bio: 'Garantiza transparencia y sostenibilidad financiera en cada etapa.',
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
      copyright: '© 2026 AVE · Aventuras en Ecuador. Todos los derechos reservados.',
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
      title: 'CIMA',
      edition: 'Chimborazo',
      tagline: '12 real expeditions. Unfiltered. Unstaged.',
      support:
        'First-person documentary series across Chimborazo: terminals, buses, real routes, and deferred post-production.',
      primaryCta: 'Secure your category',
      secondaryCta: 'Explore the project',
    },
    about: {
      eyebrow: 'The concept',
      heading: "It's not advertising. It's real history.",
      paragraph:
        "A first-person documentary that travels the way real Ecuador travels: no private vehicle — interprovincial buses, pickup trucks and long treks on foot, starting with the legendary Devil's Nose (Nariz del Diablo). CIMA documents the mountain from within.",
      noteLabel: 'Production note',
      productionNote:
        'Field filming with deferred post-production: we prioritize safety, logistics and world-class cinematic quality across all twelve expeditions.',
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
      heading: '6 exclusive categories',
      exclusivityNote: 'One brand per category',
      statusLabel: 'Available',
      items: [
        {
          name: 'Outdoor Apparel & Gear',
          examples: 'Technical jackets, mountain footwear, backpacks, tents and base layers.',
        },
        {
          name: 'Energy, Nutrition & Hydration',
          examples: 'Isotonic drinks, energy gels, supplements and lightweight nutrition.',
        },
        {
          name: 'Portable Tech & Connectivity',
          examples: 'Satellite GPS, action cameras, satellite phones and power banks.',
        },
        {
          name: 'Transport, Logistics & Hospitality',
          examples: '4x4 transport, mountain lodging, luggage and route logistics.',
        },
        {
          name: 'Banking, Digital Payments & Finance',
          examples: 'Cards, digital wallets, travel insurance and fintech solutions.',
        },
        {
          name: 'Health & Personal Care',
          examples: 'First-aid kits, sun protection, repellent and skincare.',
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
          role: 'Founding Director & Protagonist',
          bio: 'Leads the narrative vision of CIMA and stars in the journey.',
          photo: '/images/personas/gabo.jpeg',
        },
        {
          name: 'Napo',
          role: 'Route Director & Second Camera',
          bio: 'Designs and secures every route on the ground as second camera.',
          photo: '/images/personas/napo.jpeg',
        },
        {
          name: 'Estera',
          role: 'Marketing & Editing Director',
          bio: 'Builds the positioning and the editorial finish of the series.',
          photo: '/images/personas/estera.jpeg',
        },
        {
          name: 'Daría',
          role: 'Commercial Director',
          bio: 'Leads the partnerships and sponsorship model of the first edition.',
          photo: '/images/personas/daria.jpeg',
        },
        {
          name: 'Oksana',
          role: 'Financial Director',
          bio: 'Ensures transparency and financial sustainability at every stage.',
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
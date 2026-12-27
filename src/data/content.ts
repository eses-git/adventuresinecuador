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
      heading: '12 categorías oficiales de auspicio',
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
        title: '¿Tu marca no está en estas doce categorías?',
        body:
          'Existe un cupo único de Aliado Estratégico para marcas que quieren participar más allá de las categorías oficiales. Cuéntanos tu idea y diseñamos una alianza a tu medida.',
        ctas: [
          {
            label: 'Dirección General',
            href: 'https://wa.me/593988463278?text=Hola%2C%20mi%20marca%20no%20est%C3%A1%20en%20las%20doce%20categor%C3%ADas.%20Me%20interesa%20la%20opci%C3%B3n%20de%20Aliado%20Estrat%C3%A9gico%20de%20CIMA%3A%20Chimborazo.',
          },
          {
            label: 'Dirección Comercial',
            href: 'https://wa.me/593978975217?text=Hola%2C%20mi%20marca%20no%20est%C3%A1%20en%20las%20doce%20categor%C3%ADas.%20Me%20interesa%20la%20opci%C3%B3n%20de%20Aliado%20Estrat%C3%A9gico%20de%20CIMA%3A%20Chimborazo.',
          },
        ],
      },
      items: [
        {
          name: 'Equipo Técnico y Alta Montaña (Outdoor)',
          scope:
            'Calzado de montaña, chompas impermeables, mochilas técnicas, bastones, carpas, bolsas de dormir y gafas de sol/altura.',
          integration:
            'Presencia constante en pantalla. Es la prueba de fuego real: demostrar cómo responde el equipo técnico ante la lluvia, el frío y la exigencia de ruta, desde la Nariz del Diablo hasta las cumbres del Chimborazo.',
          modality: 'Mixta (provisión de equipo real + aporte en efectivo).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Energía y Nutrición de Ruta',
          scope:
            'Snacks energéticos, frutos secos, barras nutritivas, chocolate puro y café de origen.',
          integration:
            'En trayectos interprovinciales y caminatas extensas, alimentarse y sostener el ritmo es parte esencial y auténtica del documental, sin guiones ni artificios.',
          modality: 'Mixta (aporte en producto + patrocinio de episodio).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Tecnología Portátil y Conectividad',
          scope:
            'Baterías externas (power banks), teléfonos resistentes, micrófonos de solapa, tarjetas de memoria, eSIM u operadoras móviles.',
          integration:
            'Al grabar de forma autónoma con equipo móvil y sin vehículo propio, la batería y la señal en terminales y montaña son el motor que hace posible documentar la historia.',
          modality: 'Mixta o efectivo (ideal para marcas que buscan demostrar durabilidad y cobertura real).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Transporte, Logística y Seguros de Ruta',
          scope:
            'Cooperativas de transporte, buses, camionetas de apoyo, agencias logísticas y aseguradoras de viaje/salud.',
          integration:
            'Nuestra narrativa transcurre literalmente en terminales, carreteras y traslados interprovinciales. La red de transporte y el respaldo de un seguro se integran como el soporte real en cada tramo del trayecto.',
          modality: 'Aporte en efectivo + cobertura logística por parada.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Banca, Pagos Digitales y Finanzas Personales',
          scope:
            'Aplicaciones de banca móvil, billeteras digitales y cooperativas de ahorro y crédito.',
          integration:
            'Representa la autonomía de un proyecto que recorre el Ecuador real, resolviendo boletos, alimentación y traslados en ruta de forma ágil y segura.',
          modality: 'Auspiciante principal (aporte en efectivo).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Salud, Protección y Cuidado Personal',
          scope:
            'Protector solar, bálsamo labial, cremas musculares, botiquín de montaña y cadenas de farmacias.',
          integration:
            'El frío, el viento y la radiación de altura pasan factura. Mostrar el cuidado real en cámara conecta directamente con la credibilidad y la cercanía del relato.',
          modality: 'Mixta (dotación de productos para ruta + aporte en efectivo).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Gastronomía, Cafeterías y Productos Locales',
          scope:
            'Cafeterías de especialidad, huecas tradicionales, panaderías artesanales, queseras, miel o emprendimientos gastronómicos de Chimborazo y la ruta.',
          integration:
            'En cada parada de bus, pueblo o regreso de ruta, mostrar dónde come realmente el equipo y destacar sabores auténticos de la provincia.',
          modality: 'Aporte en producto/consumo + patrocinio de episodio.',
          statusLabel: 'Disponible',
        },
        {
          name: 'Educación, Deportes y Bienestar Activo',
          scope:
            'Gimnasios, centros de entrenamiento funcional, escuelas de montaña, institutos, universidades, academias de idiomas o clubes deportivos.',
          integration:
            'Conecta la preparación física, mental y el espíritu de superación que exige pasar de los 2.400 m a los 6.263 m s. n. m. del Chimborazo.',
          modality: 'Mixta (preparación física/capacitación + aporte en efectivo).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Inmobiliaria, Construcción y Desarrollo Territorial',
          scope:
            'Constructoras, urbanizaciones, proyectos turísticos/glamping, ferreterías, materiales de construcción o firmas de arquitectura.',
          integration:
            'El documental recorre territorio real, crecimiento urbano y rutas con potencial turístico en Ecuador; encaja con marcas que construyen país y apuestan por el desarrollo de la provincia.',
          modality: 'Aporte en efectivo (ideal para marcas de ticket alto en temporada).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Ropa Deportiva e Indumentaria Activa',
          scope:
            'Camisetas deportivas, buzos, licras, conjuntos de entrenamiento, uniformes del equipo y prendas ligeras de viaje.',
          integration:
            'Es la segunda piel del equipo durante los entrenamientos, los trayectos en carretera y las jornadas de caminata. Garantiza visibilidad constante de la marca en movimiento y en primer plano.',
          modality: 'Mixta (provisión de indumentaria oficial del equipo + aporte en efectivo).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Hoteles, Hospedaje y Descanso de Ruta',
          scope:
            'Hoteles, hosterías, posadas de montaña y complejos de descanso estratégico en los puntos clave de la expedición.',
          integration:
            'Detrás de cada gran jornada hay una base de operaciones real. El hotel oficial es el punto de descanso, recuperación, planificación y recarga de equipos antes y después de cada travesía.',
          modality: 'Mixta (hospedaje oficial del equipo + aporte en efectivo / patrocinio de episodio).',
          statusLabel: 'Disponible',
        },
        {
          name: 'Agua y Bebidas Oficiales',
          scope:
            'Agua embotellada/mineral, bebidas hidratantes o isotónicas, refrescos naturales y bebidas energizantes.',
          integration:
            'La hidratación en altura y en carretera es vital y ocurre frente a cámara de forma natural. Posiciona a la marca como el respaldo líquido oficial en cada etapa de la aventura.',
          modality: 'Mixta (dotación de producto para toda la expedición + patrocinio de episodio).',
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
      heading: '12 Official Sponsorship Categories',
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
        title: 'Is your brand not in these twelve categories?',
        body:
          "There is a single Strategic Partner slot for brands that want to participate beyond the official categories. Tell us your idea and we'll design a partnership tailored to you.",
        ctas: [
          {
            label: 'General Management',
            href: 'https://wa.me/593988463278?text=Hi%2C%20my%20brand%20isn%27t%20in%20the%20twelve%20categories.%20I%27m%20interested%20in%20the%20Strategic%20Partner%20option%20for%20CIMA%3A%20Chimborazo.',
          },
          {
            label: 'Commercial Management',
            href: 'https://wa.me/593978975217?text=Hi%2C%20my%20brand%20isn%27t%20in%20the%20twelve%20categories.%20I%27m%20interested%20in%20the%20Strategic%20Partner%20option%20for%20CIMA%3A%20Chimborazo.',
          },
        ],
      },
      items: [
        {
          name: 'Technical & High-Mountain Gear (Outdoor)',
          scope:
            'Mountain footwear, waterproof jackets, technical backpacks, trekking poles, tents, sleeping bags and sun/altitude glasses.',
          integration:
            'Constant on-screen presence. It is the real trial by fire: showing how technical gear responds to rain, cold and the demands of the route, from Nariz del Diablo all the way to the summits of Chimborazo.',
          modality: 'Mixed (real gear provision + cash contribution).',
          statusLabel: 'Available',
        },
        {
          name: 'Route Energy & Nutrition',
          scope:
            'Energy snacks, nuts and dried fruits, nutrition bars, dark chocolate and single-origin coffee.',
          integration:
            'On interprovincial journeys and long hikes, eating and keeping pace is an essential, authentic part of the documentary, with no scripts or set-ups.',
          modality: 'Mixed (product contribution + episode sponsorship).',
          statusLabel: 'Available',
        },
        {
          name: 'Portable Tech & Connectivity',
          scope:
            'Power banks, rugged phones, lavalier microphones, memory cards, eSIMs or mobile network operators.',
          integration:
            'By filming autonomously with mobile gear and no private vehicle, battery life and signal at terminals and on the mountain are the engine that makes documenting the story possible.',
          modality: 'Mixed or cash (ideal for brands looking to prove durability and real coverage).',
          statusLabel: 'Available',
        },
        {
          name: 'Transport, Logistics & Route Insurance',
          scope:
            'Transport cooperatives, buses, support pickup trucks, logistics agencies and travel/health insurers.',
          integration:
            'Our narrative literally takes place in terminals, roads and interprovincial transfers. The transport network and the backing of insurance weave in as the real support on every leg of the journey.',
          modality: 'Cash contribution + per-stop logistics coverage.',
          statusLabel: 'Available',
        },
        {
          name: 'Banking, Digital Payments & Personal Finance',
          scope:
            'Mobile banking apps, digital wallets and savings & credit cooperatives.',
          integration:
            'It represents the autonomy of a project travelling through the real Ecuador, handling tickets, food and transfers along the route quickly and securely.',
          modality: 'Lead sponsor (cash contribution).',
          statusLabel: 'Available',
        },
        {
          name: 'Health, Protection & Personal Care',
          scope:
            'Sunscreen, lip balm, muscle creams, mountain first-aid kits and pharmacy chains.',
          integration:
            'Cold, wind and high-altitude radiation take their toll. Showing real care on camera connects directly with the credibility and closeness of the story.',
          modality: 'Mixed (route product supply + cash contribution).',
          statusLabel: 'Available',
        },
        {
          name: 'Gastronomy, Cafés & Local Products',
          scope:
            'Specialty cafés, traditional eateries, artisan bakeries, cheese makers, honey or gastronomic ventures from Chimborazo and the route.',
          integration:
            'At every bus stop, town or return from the trail, we show where the crew actually eats and highlight authentic flavors from the province.',
          modality: 'Product/consumption contribution + episode sponsorship.',
          statusLabel: 'Available',
        },
        {
          name: 'Education, Sports & Active Wellness',
          scope:
            'Gyms, functional training centers, mountain schools, institutes, universities, language academies or sports clubs.',
          integration:
            "It connects the physical and mental preparation and the spirit of perseverance required to go from 2,400 m to Chimborazo's 6,263 m above sea level.",
          modality: 'Mixed (physical training/education + cash contribution).',
          statusLabel: 'Available',
        },
        {
          name: 'Real Estate, Construction & Territorial Development',
          scope:
            'Construction companies, residential developments, tourism/glamping projects, hardware stores, building materials or architecture firms.',
          integration:
            "The documentary travels through real territory, urban growth and routes with tourism potential in Ecuador; it fits brands that build the country and bet on the province's development.",
          modality: 'Cash contribution (ideal for high-ticket brands during the season).',
          statusLabel: 'Available',
        },
        {
          name: 'Sportswear & Active Apparel',
          scope:
            'Sports shirts, hoodies, leggings, training sets, team uniforms and lightweight travel clothing.',
          integration:
            "It is the crew's second skin during training, road journeys and hiking days. It guarantees constant brand visibility in motion and in the foreground.",
          modality: 'Mixed (official team apparel provision + cash contribution).',
          statusLabel: 'Available',
        },
        {
          name: 'Hotels, Lodging & Route Rest',
          scope:
            'Hotels, lodges, mountain inns and strategic rest complexes at the key points of the expedition.',
          integration:
            'Behind every great day there is a real base of operations. The official hotel is the point of rest, recovery, planning and recharging of gear before and after each crossing.',
          modality: 'Mixed (official team lodging + cash contribution / episode sponsorship).',
          statusLabel: 'Available',
        },
        {
          name: 'Official Water & Beverages',
          scope:
            'Bottled/mineral water, hydrating or isotonic drinks, natural refreshments and energy drinks.',
          integration:
            'Hydration at altitude and on the road is vital and happens on camera naturally. It positions the brand as the official liquid support at every stage of the adventure.',
          modality: 'Mixed (product supply for the entire expedition + episode sponsorship).',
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
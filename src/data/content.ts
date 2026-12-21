export type Language = 'es' | 'en';

export interface NavLink {
  href: string;
  label: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface Feature {
  title: string;
  description: string;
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
    subtitle: string;
    tagline: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
    audioPlay: string;
    audioPause: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraph: string;
    pullQuote: string;
  };
  team: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    members: TeamMember[];
  };
  sponsor: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    features: Feature[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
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
        { href: '#about', label: 'El proyecto' },
        { href: '#team', label: 'El equipo' },
        { href: '#sponsor', label: 'Alianzas' },
      ],
    },
    hero: {
      eyebrow: 'Aventuras en Ecuador presenta',
      title: 'CIMA',
      subtitle: 'Chimborazo',
      tagline: 'Solo para quienes miran desde arriba',
      support:
        'Serie documental cinematográfica · 12 expediciones por la mágica provincia de Chimborazo.',
      primaryCta: 'Patrocina esta edición',
      secondaryCta: 'Conoce el proyecto',
      audioPlay: 'Reproducir música',
      audioPause: 'Pausar música',
    },
    about: {
      eyebrow: 'Qué es Cima',
      heading: 'No es publicidad, es historia.',
      paragraph:
        'CIMA es una serie documental de 12 expediciones reales por los paisajes más desafiantes y memorables de Chimborazo. Nacida bajo el sello de AVE, cada episodio documenta la montaña sin filtros, con narrativa cinematográfica y respeto por el territorio.',
      pullQuote:
        'Tu marca no va a salir en un banner, va a salir en la cima del mundo.',
    },
    team: {
      eyebrow: 'El equipo fundador',
      heading: 'Quienes lideran la expedición',
      subtitle:
        'Cinco áreas alineadas para hacer de esta primera edición un estándar cinematográfico y comercial.',
      members: [
        {
          name: 'Carlos Calderón',
          role: 'Director y Fundador',
          bio: 'Líder creativo de AVE. Dirige la visión narrativa de CIMA y la estrategia general de la serie.',
        },
        {
          name: 'Napo',
          role: 'Director de Rutas',
          bio: 'Guía de montaña y profundo conocedor del territorio. Planifica y asegura cada una de las doce expediciones.',
        },
        {
          name: 'Estera',
          role: 'Directora de Marketing',
          bio: 'Construye el posicionamiento de la serie y conecta la marca con audiencias y aliados estratégicos.',
        },
        {
          name: 'Daría',
          role: 'Directora Comercial',
          bio: 'Lidera las alianzas y el modelo de auspicios de la primera edición de CIMA.',
        },
        {
          name: 'Oksana',
          role: 'Directora Financiera',
          bio: 'Garantiza la sostenibilidad y la transparencia financiera de cada etapa de producción.',
        },
      ],
    },
    sponsor: {
      eyebrow: 'Alianzas y auspicios',
      heading: 'Súmate a la primera edición',
      subtitle:
        'Buscamos marcas que quieran asociar su nombre a una historia real, audaz y perdurable en Ecuador.',
      features: [
        {
          title: 'Integración orgánica',
          description:
            'Llevamos tu marca a la narrativa, no la superponemos. Presencia integrada que suma valor a la historia.',
        },
        {
          title: 'Material audiovisual de alto nivel',
          description:
            'Producción cinematográfica de calidad internacional, pensada para representar tu marca con prestigio.',
        },
        {
          title: 'Impacto de largo plazo',
          description:
            'Una pieza audiovisual perdurable que sigue generando valor y conversación mucho después del estreno.',
        },
      ],
      ctaTitle: 'Solicita el deck comercial',
      ctaText:
        'Pide el deck comercial de la primera temporada y asegura un espacio para tu marca antes del rodaje.',
      ctaButton: 'Hablar con alianzas por WhatsApp',
    },
    footer: {
      tagline: 'Explora · Descubre · Vive',
      eyebrow: 'ALIANZAS',
      prompt: 'Lleva tu marca a la cima del mundo.',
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
    },
    floatingCta: {
      label: 'Sé Patrocinador',
    },
  },
  en: {
    brandName: 'Adventures in Ecuador',
    nav: {
      links: [
        { href: '#about', label: 'The project' },
        { href: '#team', label: 'The team' },
        { href: '#sponsor', label: 'Partnerships' },
      ],
    },
    hero: {
      eyebrow: 'Adventures in Ecuador presents',
      title: 'CIMA',
      subtitle: 'Chimborazo',
      tagline: 'Only for those who look from above',
      support:
        'Cinematic documentary series · 12 expeditions through the magical province of Chimborazo.',
      primaryCta: 'Sponsor this edition',
      secondaryCta: 'Discover the project',
      audioPlay: 'Play music',
      audioPause: 'Pause music',
    },
    about: {
      eyebrow: 'What is Cima',
      heading: "It's not advertising, it's history.",
      paragraph:
        'CIMA is a documentary series of 12 real expeditions through the most challenging and memorable landscapes of Chimborazo. Born under the AVE brand, each episode documents the mountain unfiltered, with cinematic storytelling and respect for the territory.',
      pullQuote:
        "Your brand won't be on a banner, it will be at the summit of the world.",
    },
    team: {
      eyebrow: 'The founding team',
      heading: 'Those leading the expedition',
      subtitle:
        'Five areas aligned to make this first edition a cinematic and commercial standard.',
      members: [
        {
          name: 'Carlos Calderón',
          role: 'Director & Founder',
          bio: 'Creative lead of AVE. He steers the narrative vision of CIMA and the overall strategy of the series.',
        },
        {
          name: 'Napo',
          role: 'Route Director',
          bio: 'Mountain guide with deep knowledge of the territory. He plans and secures each of the twelve expeditions.',
        },
        {
          name: 'Estera',
          role: 'Marketing Director',
          bio: 'She builds the positioning of the series and connects the brand with audiences and strategic partners.',
        },
        {
          name: 'Daría',
          role: 'Commercial Director',
          bio: "She leads the partnerships and the sponsorship model of CIMA's first edition.",
        },
        {
          name: 'Oksana',
          role: 'Financial Director',
          bio: 'She ensures the sustainability and financial transparency of every production stage.',
        },
      ],
    },
    sponsor: {
      eyebrow: 'Partnerships & sponsorship',
      heading: 'Join the first edition',
      subtitle:
        "We're looking for brands that want to associate their name with a real, bold, and enduring story in Ecuador.",
      features: [
        {
          title: 'Organic integration',
          description:
            'We bring your brand into the narrative instead of pasting it on. Integrated presence that adds value to the story.',
        },
        {
          title: 'High-level audiovisual content',
          description:
            'World-class cinematic production, designed to represent your brand with prestige.',
        },
        {
          title: 'Long-term impact',
          description:
            'An enduring audiovisual piece that keeps generating value and conversation long after release.',
        },
      ],
      ctaTitle: 'Request the commercial deck',
      ctaText:
        "Request the first season's commercial deck and secure a space for your brand before filming begins.",
      ctaButton: 'Talk to Partnerships on WhatsApp',
    },
    footer: {
      tagline: 'Explore · Discover · Live',
      eyebrow: 'PARTNERSHIPS',
      prompt: 'Take your brand to the summit of the world.',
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
    },
    floatingCta: {
      label: 'Become a Sponsor',
    },
  },
};
import { useState } from 'react';
import type { ReactElement } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { brand, content, socialLinks, whatsappLinks } from '../data/content';
import type { SocialLink } from '../data/content';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './icons';
import type { IconProps } from './icons';
import { WhatsAppButton } from './WhatsAppButton';
import { KeyArtPreview } from './KeyArtPreview';

type IconComponent = (props: IconProps) => ReactElement;

const socialIcons: Record<SocialLink['platform'], IconComponent> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YouTubeIcon,
};

const creditBrands = [
  {
    name: 'DVE Creative',
    href: 'https://dvecreative.com/',
    logo: '/images/dvecreative.png',
  },
  {
    name: 'Digital Vender Ecuador',
    href: 'https://digitalvenderecuador.com/',
    logo: '/images/dve.png',
  },
];

function CreditLink({ name, href, logo }: { name: string; href: string; logo: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-gold"
    >
      {!failed && (
        <img
          src={logo}
          alt=""
          onError={() => setFailed(true)}
          className="h-4 w-auto object-contain rounded-none"
        />
      )}
      <span className="font-medium">{name}</span>
    </a>
  );
}

export function Footer() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <footer className="border-t border-gold/25 bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-3 md:items-start">
          {/* Brand + socials */}
          <div className="flex flex-col gap-5">
            <img
              src="/images/ave-logo-titles-2.png"
              alt={t.brandName}
              className="h-auto w-56 object-contain sm:w-64 md:w-72"
            />
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center border border-gold/25 bg-navy text-muted transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Partnerships + WhatsApp Business */}
          <div className="flex flex-col items-start gap-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t.footer.eyebrow}
            </p>
            <p className="text-sm text-muted">{t.footer.prompt}</p>
            <WhatsAppButton
              href={whatsappLinks[language]}
              label={t.footer.whatsapp}
              variant="outline"
              className="w-full md:w-auto"
            />
          </div>

          {/* Official key art preview */}
          <div className="flex flex-col items-center md:items-start">
            <KeyArtPreview />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/25 pt-8 text-center md:flex-row md:text-left">
          <p className="text-sm text-muted">{t.footer.copyright}</p>
          <p className="text-xs uppercase tracking-widest text-muted">{brand.acronym}</p>
        </div>

        <div className="mt-6 border-t border-gold/15 pt-5">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-center text-xs text-muted">
            <span>{t.footer.credit.prefix}</span>
            <CreditLink {...creditBrands[0]} />
            <span>{t.footer.credit.connector}</span>
            <CreditLink {...creditBrands[1]} />
          </div>
        </div>
      </div>
    </footer>
  );
}
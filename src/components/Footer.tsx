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

export function Footer() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <footer className="border-t border-gold/25 bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand + tagline + socials */}
          <div>
            <div className="flex items-start gap-3">
              <img
                src="/images/ave-logo.png"
                alt={brand.name}
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
                  {brand.name}
                </p>
                <p className="mt-1 text-sm text-gold">{t.footer.tagline}</p>
              </div>
            </div>

            <h4 className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t.footer.follow}
            </h4>
            <div className="mt-4 flex items-center gap-3">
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

          {/* Department emails + WhatsApp Business */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t.footer.contactsTitle}
            </h4>
            <ul className="mt-5 space-y-3">
              {t.footer.contacts.map((contact) => (
                <li key={contact.email}>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[15px] text-muted transition-colors hover:text-gold"
                  >
                    <span className="text-primary">{contact.label}:</span> {contact.email}
                  </a>
                </li>
              ))}
            </ul>
            <WhatsAppButton
              href={whatsappLinks[language]}
              label={t.footer.whatsapp}
              variant="outline"
              className="mt-8 w-full md:w-auto"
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
      </div>
    </footer>
  );
}
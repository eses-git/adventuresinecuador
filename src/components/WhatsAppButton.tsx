import { WhatsAppIcon } from './icons';

type Variant = 'solid' | 'outline';

interface WhatsAppButtonProps {
  href: string;
  label: string;
  variant?: Variant;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  solid: 'bg-gold text-navy hover:bg-gold/90',
  outline: 'border border-gold text-gold hover:bg-gold/10',
};

export function WhatsAppButton({
  href,
  label,
  variant = 'solid',
  className = '',
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex min-h-[48px] items-center justify-center gap-3 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider transition-colors ${variantClasses[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
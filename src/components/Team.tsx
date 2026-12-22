import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content, type TeamMember } from '../data/content';

function TeamPortrait({ member }: { member: TeamMember }) {
  const [failed, setFailed] = useState(false);
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="block aspect-[4/5] w-full overflow-hidden border border-gold/25 bg-surface">
      {!failed && member.photo ? (
        <img
          src={member.photo}
          alt={`${member.name} — ${member.role}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-display text-2xl tracking-widest text-gold/70">
          {initials}
        </div>
      )}
    </div>
  );
}

export function Team() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="team" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {t.team.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-primary md:text-5xl">
          {t.team.heading}
        </h2>
        <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">{t.team.subtitle}</p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {t.team.members.map((member) => (
            <article key={member.name} className="group min-w-0 border border-gold/25 bg-navy p-5">
              <TeamPortrait member={member} />
              <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-gold">
                {member.role}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
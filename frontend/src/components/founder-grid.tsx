import Image from 'next/image';
import { site } from '@/lib/site';

/** Renders the co-founder cards with Person microdata and accessible image metadata. */
export function FounderGrid({ priority = false }: { priority?: boolean }) {
  return (
    <div className="founder-grid">
      {site.founders.map((founder) => (
        <article
          key={founder.name}
          className="founder-card"
          itemScope
          itemType="https://schema.org/Person"
        >
          <meta itemProp="name" content={founder.name} />
          <meta itemProp="jobTitle" content={`Co-Founder & ${founder.role}`} />
          <meta itemProp="worksFor" content="Techie Growera" />
          {founder.image ? (
            <Image
              src={founder.image}
              alt={`${founder.name} — Co-Founder & ${founder.role} at Techie Growera`}
              title={`${founder.name} — Co-Founder & ${founder.role} at Techie Growera`}
              width={224}
              height={224}
              sizes="112px"
              priority={priority}
              itemProp="image"
              className="founder-avatar"
            />
          ) : (
            <span aria-hidden="true" className="founder-initials">
              {founder.name
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </span>
          )}
          <h3 itemProp="name">{founder.name}</h3>
          <p>{founder.role}</p>
          {(founder.portfolio || founder.linkedin) && (
            <div className="founder-links">
              {founder.portfolio && (
                <a
                  href={founder.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-link"
                  itemProp="url"
                >
                  Portfolio ↗
                  <span className="sr-only"> for {founder.name} (opens in new tab)</span>
                </a>
              )}
              {founder.linkedin && (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-link"
                  itemProp="sameAs"
                >
                  LinkedIn ↗
                  <span className="sr-only"> for {founder.name} (opens in new tab)</span>
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

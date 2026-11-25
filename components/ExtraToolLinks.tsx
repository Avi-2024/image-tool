import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { extraTools } from '@/config/extra-tools';

export default function ExtraToolLinks({ currentSlug }: { currentSlug?: string }) {
  const items = currentSlug ? extraTools.filter(t => t.slug !== currentSlug) : extraTools;
  return (
    <section id="optimize" className="section pdf-tool-links" aria-labelledby="extra-tools-title">
      <div className="section-heading">
        <span className="eyebrow">OPTIMIZE &amp; PRIVACY TOOLS</span>
        <h2 id="extra-tools-title">Compress, resize, vector &amp; EXIF privacy.</h2>
        <p>Four local utilities designed to shrink files, match portal dimensions, and scrub hidden metadata with zero uploads.</p>
      </div>
      <div className="pdf-tool-grid">
        {items.map(tool => (
          <Link href={`/${tool.slug}/`} key={tool.slug}>
            <strong>{tool.label}</strong>
            <span>{tool.shortDesc}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}

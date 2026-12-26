import UploadCheck from './UploadCheck';
import Link from 'next/link';
import type { ReactNode } from 'react';
import AdSlot from '@/components/AdSlot';
import ExtraToolLinks from '@/components/ExtraToolLinks';
import FAQSection from '@/components/FAQSection';
import JsonLd from '@/components/JsonLd';
import PdfToolLinks from '@/components/PdfToolLinks';
import RelatedConverters from '@/components/RelatedConverters';
import { getLiveConverters } from '@/config/converters';
import type { ExtraToolPage } from '@/config/extra-tools';
import { site } from '@/config/site';

export default function ExtraToolRoute({
  tool,
  workspace,
}: {
  tool: ExtraToolPage;
  workspace: ReactNode;
}) {
  return (
    <div className="shell main-shell">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/">Image converter</Link>
        <span aria-hidden="true">/</span>
        <span>{tool.label}</span>
      </nav>
      <section className="route-hero">
        <span className="eyebrow">{tool.eyebrow}</span>
        <h1>{tool.h1}</h1>
        <p>{tool.intro}</p>
      </section>
      {workspace}
      {['signature-resizer','signature-resizer-140x60-20kb','signature-resizer-300x100','pan-card-photo-signature-resizer','passport-photo-resizer','resize-image','compress-image','compress-image-to-20kb','compress-image-to-50kb'].includes(tool.slug) && <UploadCheck signature={tool.slug==='signature-resizer-140x60-20kb'||tool.slug==='signature-resizer-300x100'} />}
      <AdSlot id={`${tool.slug}-below-tool`} slotPosition="below-tool" />
      <section className="section how-section">
        <div className="section-heading">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>How to use {tool.label} privately in your browser</h2>
          <p>{tool.relatedToolNote}</p>
          {tool.guideLink && (
            <p className="guide-link-note">
              {tool.guideLink.description}{' '}
              <a href={tool.guideLink.href}>{tool.guideLink.label}</a>
            </p>
          )}
        </div>
        <ol className="steps">
          {tool.howToSteps.map((step, index) => (
            <li key={step}>
              <span>0{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
      <FAQSection faqs={tool.faqs} />
      <ExtraToolLinks currentSlug={tool.slug} />
      <RelatedConverters items={getLiveConverters()} />
      <PdfToolLinks />
      <JsonLd
        value={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Image converter', item: site.url },
            { '@type': 'ListItem', position: 2, name: tool.label, item: `${site.url}/${tool.slug}/` },
          ],
        }}
      />
      <JsonLd
        value={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: `${tool.label} — ToolValueLab Images`,
          url: `${site.url}/${tool.slug}/`,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Modern web browser',
        }}
      />
      <JsonLd
        value={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: tool.faqs.map(f => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
    </div>
  );
}

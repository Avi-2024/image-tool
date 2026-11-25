import { pageMetadata } from '@/lib/seo/metadata';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, SlidersHorizontal, Layers } from 'lucide-react';
import Converter from '@/components/Converter';
import ExtraToolLinks from '@/components/ExtraToolLinks';
import RelatedConverters from '@/components/RelatedConverters';
import PdfToolLinks from '@/components/PdfToolLinks';
import FAQSection from '@/components/FAQSection';
import AdSlot from '@/components/AdSlot';
import JsonLd from '@/components/JsonLd';
import { getLiveConverters } from '@/config/converters';
import { site } from '@/config/site';

export const metadata = pageMetadata(
  'Free Image Converter, Compressor & PDF Tool — No Upload | ToolValueLab Images',
  'Convert JPG, PNG & WebP, compress images to exact 20KB/50KB/100KB limits, resize dimensions, convert SVG to PNG, strip EXIF GPS data and convert PDFs privately in your browser.',
  '/'
);

const faqs = [
  {
    question: 'Do my images leave my device?',
    answer: 'No image payload is uploaded by this converter. Your browser loads the site assets, then decodes, compresses, resizes and converts your selected files locally. See our privacy page for the details.'
  },
  {
    question: 'Which image and document tools are available?',
    answer: 'Convert still JPG/JPEG, PNG and WebP images, compress photos to exact target KB sizes (such as 20KB, 50KB or 100KB), resize dimensions, render SVG vectors to high-DPI PNG, strip EXIF/GPS metadata losslessly, and convert between images and PDF. Animated GIF, AVIF and HEIC remain outside scope.'
  },
  {
    question: 'Will my converted files be smaller?',
    answer: 'It depends on the image and the output format. PNG copies of photographs can be larger. Use our Compress Image to KB tool when you want JPG or WebP files fitted to strict upload limits.'
  },
  {
    question: 'Is there a file limit?',
    answer: 'You can select 30 files, up to 25 MB each. Images must be under 40 megapixels and 16,384 pixels per side. Your device may need smaller batches; ZIP downloads are limited to 150 MB of output.'
  }
];

export default function Home() {
  return (
    <div className="shell main-shell">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" />FREE PRIVATE IMAGE TOOLS</span>
          <h1>Convert &amp; optimize images.<br /><span>Keep them private.</span></h1>
          <p>Convert JPG, PNG, WebP, SVG &amp; PDFs, compress to exact KB,<br className="desktop-break" /> and strip EXIF metadata without uploading your files.</p>
        </div>
        <div className="hero-aside">
          <ShieldCheck className="privacy-symbol" size={30} strokeWidth={1.4} />
          <strong>Local by default.</strong>
          <span>No uploads. No account.<br />Just the file you need.</span>
        </div>
      </section>
      <Converter />
      <AdSlot id="home-below-tool" slotPosition="below-tool" />
      <div className="benefit-strip">
        <div><ShieldCheck size={18} /><span>Locally processed</span></div>
        <div><Layers size={18} /><span>Up to 30 images</span></div>
        <div><SlidersHorizontal size={18} /><span>Exact KB &amp; quality controls</span></div>
      </div>
      <ExtraToolLinks />
      <RelatedConverters items={getLiveConverters()} />
      <PdfToolLinks />
      <section className="how-section section">
        <div className="section-heading">
          <span className="eyebrow">LESS FRICTION</span>
          <h2>From your device.<br />Back to your device.</h2>
          <p>No detours through an upload server.</p>
          <Link href="/privacy/" className="inline-link">How local processing works <ArrowUpRight size={15} /></Link>
        </div>
        <ol className="steps">
          <li><span>01</span><div><h3>Choose your images</h3><p>Drop a batch or browse your files. We check the actual image format before adding a preview.</p></div></li>
          <li><span>02</span><div><h3>Convert, compress or scrub</h3><p>Pick JPG, PNG or WebP, or open specialized tools for target-KB compression, resizing, SVG export and EXIF stripping.</p></div></li>
          <li><span>03</span><div><h3>Take your files with you</h3><p>See the real output size, then download an image or a ZIP. Clear the queue when you’re done.</p></div></li>
        </ol>
      </section>
      <FAQSection faqs={faqs} />
      <JsonLd value={{ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url }} />
      <JsonLd value={{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'ToolValueLab Images Image Converter', url: site.url, applicationCategory: 'MultimediaApplication', operatingSystem: 'Modern web browser', browserRequirements: 'JavaScript and Canvas image encoding required' }} />
      <JsonLd value={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }} />
    </div>
  );
}

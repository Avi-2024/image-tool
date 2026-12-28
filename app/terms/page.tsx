import { pageMetadata } from '@/lib/seo/metadata';
import Link from 'next/link';

export const metadata = pageMetadata(
  'Terms & Conditions | ToolValueLab Images',
  'Terms and conditions governing the use of ToolValueLab Images browser-local image conversion, compression, and PDF utilities.',
  '/terms/'
);

export default function TermsPage() {
  return (
    <article className="shell prose-page">
      <span className="eyebrow">TERMS &amp; CONDITIONS</span>
      <h1>Terms of Use</h1>
      <p className="lead">
        By accessing ToolValueLab Images (<code>https://images.toolvaluelab.com</code>), you agree
        to these Terms &amp; Conditions. All image conversion, resizing, compression, and PDF
        utilities run locally in your browser.
      </p>

      <h2>1. Browser-Local Processing &amp; User Responsibility</h2>
      <p>
        You retain full ownership and responsibility for any images, signatures, documents, or PDFs
        you process in your browser. Because files are not uploaded to ToolValueLab servers, always
        keep backups of your original files before saving compressed or resized copies.
      </p>

      <h2>2. Exam &amp; Government Portal Presets</h2>
      <p>
        Preset dimensions and KB targets (such as 140×60 signatures, passport photos, or PAN/SSC
        presets) are provided for convenience based on published exam guidelines. Always verify the
        latest official portal instructions before final submission.
      </p>

      <h2>3. Acceptable Use &amp; Availability</h2>
      <p>
        These utilities are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis
        for lawful personal and business use. Automated scraping, abuse of hosting bandwidth, or
        disruption of service availability is prohibited.
      </p>

      <h2>4. Advertising &amp; Privacy</h2>
      <p>
        This site may display Google AdSense advertisements as described in our{' '}
        <Link href="/privacy/">Privacy Policy</Link>. Questions or corrections can be submitted via
        our <Link href="/contact/">Contact page</Link>.
      </p>

      <Link href="/" className="inline-link">
        Back to the converter →
      </Link>
    </article>
  );
}

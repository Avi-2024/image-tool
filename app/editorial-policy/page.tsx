import { pageMetadata } from '@/lib/seo/metadata';
import Link from 'next/link';

export const metadata = pageMetadata(
  'Editorial Policy — Accuracy, Testing & Privacy Standards | ToolValueLab Images',
  'How ToolValueLab Images tests browser-local image and PDF tools, verifies exam preset dimensions, and maintains editorial independence.',
  '/editorial-policy/'
);

export default function EditorialPolicyPage() {
  return (
    <article className="shell prose-page">
      <span className="eyebrow">EDITORIAL STANDARDS</span>
      <h1>How We Build &amp; Verify Image Utilities</h1>
      <p className="lead">
        Every converter, resizer, and written guide on ToolValueLab Images is reviewed for browser-local privacy, accurate pixel output, and practical documentation.
      </p>

      <h2>1. Zero-Upload Engineering Standard</h2>
      <p>
        We design every utility to execute locally using WebAssembly, HTML5 Canvas, and browser Worker threads so personal documents, signatures, and ID photos stay on your device. Any tool page that cannot run safely without a remote server upload is not published here.
      </p>

      <h2>2. Preset Verification &amp; Updates</h2>
      <p>
        When we publish exam or portal presets (such as PAN card, SSC, RRB, or passport photo dimensions), we cross-check pixel widths, aspect ratios, DPI guidance, and KB limits against public portal instructions and update guides whenever formats change.
      </p>

      <h2>3. Independence &amp; Corrections</h2>
      <p>
        Advertisements served via Google AdSense help keep all tools free without paywalls or daily file limits, and never influence which presets or technical recommendations we publish. If you spot a broken preset or outdated instruction, please report it through our <Link href="/contact/">Contact page</Link>.
      </p>

      <p>
        See also our <Link href="/about/">About page</Link>, <Link href="/privacy/">Privacy Policy</Link>, <Link href="/terms/">Terms &amp; Conditions</Link>, and <Link href="/disclaimer/">Disclaimer</Link>.
      </p>
      <Link href="/" className="inline-link">Back to the converter →</Link>
    </article>
  );
}

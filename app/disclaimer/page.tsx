import { pageMetadata } from '@/lib/seo/metadata';
import Link from 'next/link';

export const metadata = pageMetadata(
  'Disclaimer — Browser-Local Processing & Accuracy | ToolValueLab Images',
  'Important disclaimer for ToolValueLab Images browser-based image compression, resizing, PDF conversion, and exam photo preset tools.',
  '/disclaimer/'
);

export default function DisclaimerPage() {
  return (
    <article className="shell prose-page">
      <span className="eyebrow">DISCLAIMER</span>
      <h1>Tool &amp; Exam Preset Disclaimer</h1>
      <p className="lead">
        ToolValueLab Images provides free, browser-local image and PDF utilities on an &ldquo;as is&rdquo; basis for everyday productivity and document preparation.
      </p>

      <h2>1. Official Exam &amp; Government Portal Rules</h2>
      <p>
        Dimension and file-size presets (such as 140×60 px signatures, 300×100 px signatures, PAN card, SSC, IBPS, or passport photo presets) are provided as convenience helpers based on commonly published portal guidelines. Examination boards and government portals update upload rules periodically. Always verify the latest official notification before submitting your application, and keep original uncropped files as backup.
      </p>

      <h2>2. Local Processing &amp; Visual Verification</h2>
      <p>
        All resizing, cropping, format conversion, EXIF removal, and PDF operations run inside your browser memory without server uploads. Re-encoding an image can alter color profiles or compression quality—always inspect the downloaded file visually and check its exact pixel dimensions and KB size before uploading to third-party portals.
      </p>

      <h2>3. Advertising &amp; External Links</h2>
      <p>
        ToolValueLab Images may display advertisements served through Google AdSense and link to companion resources such as <a href="https://toolvaluelab.com/">ToolValueLab</a>. We do not endorse third-party products or services shown in advertisements.
      </p>

      <p>
        Read our <Link href="/privacy/">Privacy Policy</Link>, <Link href="/terms/">Terms &amp; Conditions</Link>, and <Link href="/editorial-policy/">Editorial Policy</Link>, or reach out via <Link href="/contact/">Contact</Link>.
      </p>
      <Link href="/" className="inline-link">Back to the converter →</Link>
    </article>
  );
}

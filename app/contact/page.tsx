import Link from 'next/link';
import { pageMetadata } from '@/lib/seo/metadata';
import ContactForm from '@/components/ContactForm';
import { site } from '@/config/site';

export const metadata = pageMetadata(
  'Contact & Troubleshooting | ToolValueLab Images',
  'Get help with image conversion, signature resizing and PDF downloads. Find out what to include in a bug report without sending personal files.',
  '/contact/'
);

export default function Contact() {
  return (
    <article className="shell prose-page">
      <span className="eyebrow">QUESTIONS &amp; FEEDBACK</span>
      <h1>Contact ToolValueLab Images</h1>
      <p className="lead">Tell us which tool you used, what you expected and what happened instead. Keep your original files on your device.</p>
      <h2>What to include in a report</h2>
      <p>Include the tool URL, browser, device, input format and approximate file size. For a failed conversion, copy the error text and list the settings you chose. Remove personal details, filenames and document numbers.</p>
      {site.contactEmail ? <ContactForm /> : (
        <p><a href="https://toolvaluelab.com/contact/">Contact the ToolValueLab team</a> and mention ToolValueLab Images in your message.</p>
      )}
      <h2>Why is my signature the right size but still rejected?</h2>
      <p>Pixel dimensions and file size are separate requirements. Check the minimum and maximum KB limits, the required format and the width and height. Use the <Link href="/signature-resizer-140x60-20kb/">140×60 signature preset</Link> only if those dimensions match your form.</p>
      <h2>Why are my PDF pages in the wrong order?</h2>
      <p>Open <Link href="/image-to-pdf/">Images to PDF</Link> and use the up and down controls to put the images in reading order before creating the PDF. If a large batch fails, try a smaller group first.</p>
      <h2>Should I send a sample file?</h2>
      <p>No. Describe the issue without attaching a signature, passport photo or other private document. If possible, repeat the steps with a non-sensitive test image and tell us whether the issue persists.</p>
    </article>
  );
}

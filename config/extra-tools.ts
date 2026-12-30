export interface ExtraToolPage {
  slug:
    | 'compress-image'
    | 'resize-image'
    | 'svg-to-png'
    | 'remove-exif'
    | 'passport-photo-resizer'
    | 'signature-resizer'
    | 'crop-image'
    | 'signature-resizer-140x60-20kb'
    | 'signature-resizer-300x100'
    | 'pan-card-photo-signature-resizer'
    | 'compress-image-to-20kb'
    | 'compress-image-to-50kb'
    | 'compress-image-to-100kb'
    | 'rrb-ntpc-photo-signature-resizer'
    | 'youtube-thumbnail-downloader'
    | 'social-media-banner-resizer'
    | 'qr-code-generator'
    | 'favicon-generator';
  label: string;
  shortDesc: string;
  eyebrow: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  howToSteps: string[];
  faqs: { question: string; answer: string }[];
  relatedToolNote: string;
  guideLink?: { href: string; label: string; description: string };
}

export const extraTools: ExtraToolPage[] = [
  {
    slug: 'compress-image',
    label: 'Compress Image to KB',
    shortDesc: 'Reduce JPG, PNG and WebP files for 20 KB, 50 KB or 100 KB limits.',
    eyebrow: 'IMAGE COMPRESSOR',
    title: 'Compress Images to a KB Limit | ToolValueLab Images',
    metaDescription: 'Compress JPG, PNG and WebP images for file size limits like 20KB, 50KB or 100KB privately in your browser. Batch ZIP download with zero server uploads.',
    h1: 'Compress images to a KB limit.',
    intro: 'Reduce image file sizes for online portals, email limits and web pages without uploading photos. Use the quality slider or choose size presets like 20 KB, 50 KB and 100 KB.',
    howToSteps: [
      'Select JPG, PNG or WebP images directly from your device.',
      'Choose Quality Slider or Exact Target KB (20 KB, 50 KB, 100 KB or custom size).',
      'Pick JPG or WebP output format and run compression in your browser.',
      'Verify the actual compressed size and download single images or a ZIP batch.'
    ],
    faqs: [
      {
        question: 'How does compressing an image to an exact KB target work?',
        answer: 'The compressor tests compression quality between 15% and 94% right inside your browser. If a high-resolution photo is still larger than your KB limit at minimum quality, it steps down dimensions proportionally until your file fits under the target.'
      },
      {
        question: 'Why does PNG output sometimes compress less than JPG or WebP?',
        answer: 'PNG is lossless, so photographic images remain large in PNG format. Switching compressed output to JPG or WebP achieves dramatic file size reductions suitable for 20 KB to 100 KB portal limits.'
      },
      {
        question: 'Are my documents or ID photos uploaded to compress them?',
        answer: 'Never. All resizing and encoding runs locally via your browser canvas and saves straight to your downloads folder.'
      },
      {
        question: 'Can I compress multiple photos to 50 KB at once?',
        answer: 'Yes. Drop up to 30 images together, apply your 50 KB target, and export all ready files together inside one ZIP archive.'
      }
    ],
    relatedToolNote: 'Useful for exam applications, passport uploads, and faster page loads when strict file size limits apply.'
  },
  {
    slug: 'resize-image',
    label: 'Resize Image Online',
    shortDesc: 'Change image pixel dimensions, percentage scale or social presets privately.',
    eyebrow: 'PRIVATE BULK IMAGE RESIZER',
    title: 'Resize Image Online Free — Custom Pixels & Aspect Lock',
    metaDescription: 'Resize JPG, PNG and WebP photos in exact pixels or percentages right inside your browser. Lock aspect ratio, keep PNG transparency and export ZIP batches privately.',
    h1: 'Resize photos cleanly. Zero uploads.',
    intro: 'Adjust photo width and height by exact pixels, percentage scaling or social and ID presets. High-quality browser resampling keeps sharp typography and transparent backgrounds intact.',
    howToSteps: [
      'Choose up to 30 JPG, PNG or WebP images from your device.',
      'Select custom Width/Height pixels, percentage scaling, or quick presets.',
      'Keep Lock Aspect Ratio enabled to avoid stretching or cropping distortion.',
      'Click Resize images and download each resized file or a ZIP bundle.'
    ],
    faqs: [
      {
        question: 'Does Lock Aspect Ratio prevent image stretching?',
        answer: 'Yes. With aspect lock turned on, entering a width automatically scales height proportionally—or scales within your maximum bounding dimensions without distorting subjects.'
      },
      {
        question: 'Will transparent PNG logos keep transparency after resizing?',
        answer: 'Yes. Choosing PNG or WebP output preserves transparent alpha channels cleanly during browser resampling.'
      },
      {
        question: 'What presets are included for quick resizing?',
        answer: 'Built-in presets cover 1280px HD width, 1920px Full HD width, 1080×1080 square social posts, 1200×630 OpenGraph cards, and 600×600 profile/ID bounding frames.'
      }
    ],
    relatedToolNote: 'Designed for social thumbnails, responsive website assets, and clean document dimensions.'
  },
  {
    slug: 'svg-to-png',
    label: 'SVG to PNG Converter',
    shortDesc: 'Render crisp 1x, 2x, 3x or 4x high-DPI PNG & JPG copies from SVG vectors.',
    eyebrow: 'HIGH-DPI VECTOR EXPORT',
    title: 'SVG to PNG Converter – High Resolution, 2× to 4×',
    metaDescription: 'Convert SVG to high-resolution PNG with transparency or JPG with a solid background. Choose 1×, 2×, 3× or 4× in your browser without uploading files.',
    h1: 'Convert SVG to high-resolution PNG',
    intro: 'Turn scalable SVG logos, icons and diagrams into crisp raster PNG or JPG images at 1x, 2x, 3x or 4x scale without uploading proprietary brand files.',
    howToSteps: [
      'Add one or more SVG files from your computer.',
      'Select transparent PNG or solid-background JPG output.',
      'Pick a resolution scale multiplier (1x, 2x, 3x or 4x) for sharp Retina exports.',
      'Render in your browser and download crisp raster PNGs or a ZIP package.'
    ],
    faqs: [
      {
        question: 'Does SVG to PNG preserve transparent backgrounds?',
        answer: 'Yes. Exporting to PNG preserves the full transparent canvas background of your SVG artwork, while JPG uses your selected fill color.'
      },
      {
        question: 'How many pixels will a 4× SVG export have?',
        answer: 'Multiply the original width and height by four. A 128 × 64 pixel SVG becomes a 512 × 256 pixel PNG at 4×. Choose 2× for a 256 × 128 pixel copy.'
      },
      {
        question: 'Are external remote fonts or scripts inside SVGs executed?',
        answer: 'No. For safety and offline speed, active script elements are stripped and vector graphics render strictly as local static image markup inside your browser.'
      },
      {
        question: 'How do I convert SVG to PNG in high resolution?',
        answer: 'Choose the 3× or 4× high-resolution scale multiplier before exporting. Because SVGs are vector-based, scaling up produces razor-sharp high-DPI PNGs with zero blur.'
      }
    ],
    relatedToolNote: 'Ideal for designers and developers exporting crisp app icons, logos, and social graphics.'
  },
  {
    slug: 'remove-exif',
    label: 'Remove EXIF & GPS Data',
    shortDesc: 'Strip hidden GPS coordinates, camera model & metadata losslessly in-browser.',
    eyebrow: 'LOSSLESS METADATA PRIVACY SCRUBBER',
    title: 'Remove EXIF Data & GPS Location Privately — Lossless Scrubber | ToolValueLab Images',
    metaDescription: 'Inspect and strip hidden GPS coordinates, camera serials, EXIF, XMP and IPTC metadata from JPG and PNG images locally with zero pixel quality loss.',
    h1: 'Strip EXIF & GPS tags before sharing.',
    intro: 'Smartphone photos silently embed GPS coordinates, timestamps, and camera serial metadata inside JPG and PNG headers. Inspect hidden segments locally and strip them losslessly without recompressing pixels.',
    howToSteps: [
      'Select JPG, PNG or WebP images to inspect metadata markers on your device.',
      'Review detected EXIF, GPS hints, XMP, IPTC or PNG text chunks.',
      'Click Scrub metadata to remove identifying headers directly inside your browser.',
      'Download cleaned files knowing JPEG and PNG pixel streams were preserved losslessly.'
    ],
    faqs: [
      {
        question: 'Does removing EXIF data reduce JPEG photo quality?',
        answer: 'No. For JPEG and PNG files, our scrubber strips metadata segments (APP1 EXIF/XMP, IPTC, COM, PNG eXIf/tEXt) directly from binary headers while leaving image pixel streams completely untouched.'
      },
      {
        question: 'What sensitive details live inside EXIF metadata?',
        answer: 'Digital cameras and phones often record exact GPS latitude and longitude, capture date and time, device make and model, lens specs, and editing software history.'
      },
      {
        question: 'How does WebP metadata removal work?',
        answer: 'For WebP images, clean browser canvas re-encoding generates a fresh bitstream stripped of embedded EXIF and XMP metadata chunks.'
      }
    ],
    relatedToolNote: 'Built for privacy-conscious sharing on marketplaces, blogs, journalism, and public forums.'
  },
  {
    slug: 'passport-photo-resizer',
    label: 'Passport Photo Resizer',
    shortDesc: 'Format 3.5x4.5cm, 2x2 inch & 20KB–50KB visa/exam photos locally without uploads.',
    eyebrow: 'PASSPORT, VISA & EXAM PHOTO MAKER',
    title: 'Passport Photo Resizer — 3.5x4.5cm, 200x230px & 20–50 KB',
    metaDescription: 'Create passport, visa, PAN, SSC, UPSC and GATE photos at exact 3.5x4.5cm (413x531px) or 200x230px under 20KB or 50KB privately in your browser.',
    h1: 'Passport Photo Resizer: 3.5×4.5cm, 200×230px & 20–50 KB.',
    intro: 'Government portals, visas, SSC, UPSC and GATE exams enforce strict pixel ratios and KB limits. Crop-fit portraits to 3.5x4.5cm (413x531 px), 200x230 px or 2x2 inch under 20 KB or 50 KB without uploading identity photos.',
    howToSteps: [
      'Upload your portrait photo directly from phone or computer (processed locally).',
      'Pick an exam or visa preset (India 3.5x4.5cm, SSC 200x230px, PAN 3.5x2.5cm, or US 2x2in).',
      'Adjust the optional KB limit (20 KB, 50 KB, or custom) so forms accept the file immediately.',
      'Download your formatted JPG photo with verified pixel dimensions and exact KB size.'
    ],
    faqs: [
      {
        question: 'What pixel size equals 3.5 x 4.5 cm at 300 DPI for Indian portals?',
        answer: 'At standard 300 DPI print resolution, 3.5 cm by 4.5 cm converts cleanly to 413 by 531 pixels. Many SSC and UPSC online forms also specify compact screen limits like 200 by 230 pixels under 20 KB to 50 KB.'
      },
      {
        question: 'How do I resize a passport photo to 20 KB – 50 KB for IBPS, SBI, or PAN?',
        answer: 'Pick the SSC/IBPS (200x230 px) or PAN NSDL (213x213 px) preset, set the target KB ceiling to 20 KB or 50 KB, and download the JPG file instantly without losing facial clarity.'
      },
      {
        question: 'Does the passport resizer stretch my face when changing proportions?',
        answer: 'No. It performs centered aspect-preserving cropping so proportions stay natural and distortion-free before compressing to your exact KB limit.'
      },
      {
        question: 'Are passport photos or ID portraits ever sent to a cloud server?',
        answer: 'Never. All cropping, scaling and JPG compression runs inside your own browser tab with zero server uploads.'
      }
    ],
    relatedToolNote: 'Need to match handwritten signatures too? Pair with our Signature Resizer for 140x60px (10–20 KB) exam uploads.',
    guideLink: {
      href: 'https://nexilolabs.com/ssc-cgl-upsc-gate-photo-signature-size-guide-2026/',
      label: 'SSC CGL, UPSC, GATE & IBPS Photo & Signature Size Rules (2026)',
      description: 'Need exact 2026 exam portal pixel & KB limits?',
    },
  },
  {
    slug: 'signature-resizer',
    label: 'Signature Resizer (KB/px)',
    shortDesc: 'Resize scanned signatures to 140x60px, 280x80px & 10KB–20KB with clean white paper.',
    eyebrow: 'EXAM & PAN SIGNATURE RESIZER',
    title: 'Signature & Sign Image Resizer — 140×60, 300×100 px & KB',
    metaDescription: 'Free sign image resizer & 140×60 pixel converter. Resize signatures to 140×60, 280×80, or 300×100 px (10–50 KB JPG) with white paper cleanup. No upload.',
    h1: 'Resize a signature by pixels and file size',
    intro: 'Check the width, height and file size range on your form. Choose a matching preset or enter custom dimensions, then preview the JPG and check that every stroke is visible.',
    howToSteps: [
      'Select your photographed or scanned signature image from your device.',
      'Choose a portal preset (SSC/IBPS 140x60px, GATE/NEET 280x80px, PAN 4.5x2cm, or Custom).',
      'Leave Clean Paper Background enabled to brighten dark mobile shadows onto crisp white paper.',
      'Check the measured size and preview, then download the JPG.'
    ],
    faqs: [
      {
        question: 'Which signature size should I choose?',
        answer: 'Use the dimensions printed on the form. For a 140×60 pixel requirement, choose the 140×60 preset. For other dimensions, select a matching preset or use Custom.'
      },
      {
        question: 'Can I use a preset for a different form?',
        answer: 'Yes, if the dimensions, format and file size range match. Check the current instructions before using a preset named after an exam.'
      },
      {
        question: 'Why can a small JPG still be rejected?',
        answer: 'Check the minimum file size as well as the maximum. Also verify the pixel dimensions, contrast and image format.'
      },
      {
        question: 'Will Clean Fit crop off the edges of my signature?',
        answer: 'No. Unlike portrait crops, the Signature Resizer uses aspect-preserving contain scaling onto a solid white background so every stroke stays intact.'
      },
      {
        question: 'Is uploading my personal signature safe?',
        answer: 'Nothing is uploaded anywhere. All processing happens strictly inside browser memory on your computer or smartphone.'
      },
      {
        question: 'How do I resize a signature to at least 300px width and 100px height?',
        answer: 'Select the Custom preset in this sign image resizer, enter 300 px width and 100 px height (or higher if your portal allows, such as 350×120 px), pick your target KB limit, and download the JPG with Clean Paper Background enabled.'
      }
    ],
    relatedToolNote: 'Built for PAN NSDL/UTIITSL, SSC CGL, IBPS, RRB, GATE and university admission forms.',
    guideLink: {
      href: 'https://nexilolabs.com/ssc-cgl-upsc-gate-photo-signature-size-guide-2026/',
      label: '2026 Exam Portal Photo & Signature Size Matrix (SSC, IBPS, UPSC, GATE)',
      description: 'Check official signature pixel dimensions & black-ink rules:',
    },
  },
  {
    slug: 'crop-image',
    label: 'Crop Image by Ratio',
    shortDesc: 'Center-crop photos cleanly to 1:1, 4:5, 16:9, 9:16 Reels or custom pixel frames.',
    eyebrow: 'ASPECT RATIO PHOTO CROPPER',
    title: 'Crop Image by Size & Ratio — 9:16, 16:9, 4:5 & Square',
    metaDescription: 'Crop image by size (custom pixels) or exact aspect ratio (1:1, 4:5, 16:9, 9:16 Reels) privately in your browser with batch ZIP export.',
    h1: 'Crop images to 9:16, 16:9, 4:5 or square',
    intro: 'Frame multiple photos uniformly for social feeds, thumbnails, e-commerce product squares or vertical Reels without stretching subjects or uploading originals.',
    howToSteps: [
      'Add up to 30 JPG, PNG or WebP images directly from your device.',
      'Pick a framing preset (1:1 Square, 4:5 Portrait, 16:9 Widescreen, 9:16 Story) or custom pixels.',
      'Choose PNG, JPG or WebP output format depending on transparency or size needs.',
      'Run cropping locally and download individual images or a single ZIP archive.'
    ],
    faqs: [
      {
        question: 'How do I crop a photo to 9:16 for a Story?',
        answer: 'Choose the 9:16 Story preset and check the framing before downloading. A 1080 × 1920 image is 9:16. The 16:9 preset creates a horizontal frame instead.'
      },
      {
        question: 'Does cropping by aspect ratio stretch or distort the image?',
        answer: 'No. The tool uses centered aspect-ratio cropping, trimming equal edges symmetrically so subjects maintain natural geometry.'
      },
      {
        question: 'Can I batch-crop dozens of product photos to 1:1 square at once?',
        answer: 'Yes. Drop up to 30 images together, select 1:1 Square (1080x1080), and export all cropped files cleanly in one ZIP download.'
      },
      {
        question: 'Which output format should I choose after cropping?',
        answer: 'Choose PNG when keeping transparent logos crisp, JPG for smaller photographic uploads, or WebP for lightweight modern web pages.'
      },
      {
        question: 'How do I crop an image by exact pixel size?',
        answer: 'Select the Custom size preset inside the workspace, type your exact target width and height in pixels, and run cropping in your browser—no uploads required.'
      },
      {
        question: 'How do I make a 2:1 crop or 2:1 image frame?',
        answer: 'Choose the Custom size preset and enter a 2:1 width-to-height ratio such as 1200×600 or 1600×800 pixels to create a clean 2:1 widescreen crop without stretching your photo.'
      }
    ],
    relatedToolNote: 'Ideal for consistent product cards, YouTube thumbnails, Instagram carousels and social headers.'
  },
  {
    slug: 'signature-resizer-140x60-20kb',
    label: '140×60 Signature Resizer (20 KB)',
    shortDesc: 'Start with a 140×60 pixel JPG canvas and a 20 KB size limit.',
    eyebrow: '140×60 PIXEL JPG PRESET',
    title: 'Signature Resizer 140×60 px (20–50 KB) | 50×20mm JPG',
    metaDescription: 'Resize signature to 140×60 px (50×20mm) under 20 KB, 30 KB, 40 KB, or 50 KB JPG locally in your browser. Free SSC, IBPS, RRB & PAN tool.',
    h1: 'Resize Signature to 140×60 Pixels (20 KB / 30 KB / 40 KB / 50 KB)',
    intro: 'Choose a signature scan and click Process. This preset fits your signature onto a 140×60 pixel (50mm × 20mm) white canvas and lets you target 20 KB, 30 KB, 40 KB, or 45 KB JPG limits.',
    howToSteps: [
      'Drop your scanned or phone-clicked signature image (processed locally in browser).',
      'Keep the pre-selected SSC / IBPS (140×60px, ≤20KB) preset and Clean Paper Background enabled.',
      'Click Process to scale your full signature cleanly onto a 140×60 white canvas.',
      'Check the JPG size against both limits on your form before submitting.'
    ],
    faqs: [
      {
        question: 'Does 140×60 pixels mean the file will be exactly 20 KB?',
        answer: 'No. The pixel dimensions set the width and height. The JPG size depends on the image detail and compression. Check the measured size before submitting.'
      },
      {
        question: 'What if my signature is smaller than 10 KB?',
        answer: 'If the form requires 10–20 KB, a file below 10 KB is outside that range. Try the original scan with less compression and check the dimensions again.'
      },
      {
        question: 'Why does my signature look too small on the canvas?',
        answer: 'Wide blank margins take up space on the canvas. Crop excess paper around the signature first, leaving a small margin so the pen strokes remain intact.'
      },
      {
        question: 'Is my personal signature uploaded to any server?',
        answer: 'No. Every pixel resize and KB compression step runs inside your own browser tab with zero cloud uploads.'
      },
      {
        question: 'Can I resize a 140×60 pixel signature to 30 KB, 40 KB, or under 50 KB?',
        answer: 'Yes. Use the KB target control in the workspace to set 20 KB, 30 KB, 40 KB, 45 KB, or 50 KB depending on whether your portal is SSC, IBPS, RRB, or state exam.'
      },
      {
        question: 'Is 50mm × 20mm the same as 140×60 pixels for signature upload?',
        answer: 'Yes, for most Indian exam forms (SSC, IBPS, RRB) at standard 72–96 DPI screen resolution, 50mm × 20mm corresponds to the 140×60 pixel signature box.'
      },
      {
        question: 'Is 60 × 140 (60 140) the same as 140 × 60 pixels for signature resize?',
        answer: 'Many exam notices list height first (60 × 140 px) while image tools list width first (140 × 60 px). For horizontal signatures, width is 140 px and height is 60 px—this preset handles 140×60 px automatically.'
      }
    ],
    relatedToolNote: 'Pre-set for SSC CGL, CHSL, MTS, IBPS PO/Clerk, SBI and RRB online forms.',
    guideLink: {
      href: 'https://nexilolabs.com/ssc-cgl-upsc-gate-photo-signature-size-guide-2026/',
      label: 'SSC CGL, IBPS & GATE Photo & Signature Size Rules (2026)',
      description: 'Need full 2026 portal rules?'
    }
  },
  {
    slug: 'pan-card-photo-signature-resizer',
    label: 'PAN Card Photo & Sign Resizer',
    shortDesc: 'Format NSDL (Protean) & UTIITSL PAN photos & signatures to exact px & KB.',
    eyebrow: 'NSDL & UTIITSL PAN PRESET',
    title: 'PAN Card Photo & Signature Resizer — NSDL & UTIITSL (20–50 KB)',
    metaDescription: 'Resize PAN card photo and signature for NSDL (Protean) and UTIITSL portals in your browser. Hit exact 213×213px / 3.5×2.5cm and ≤50KB JPG limits privately.',
    h1: 'PAN Card Photo & Signature Resizer (NSDL / UTIITSL).',
    intro: 'Pre-configured for Indian PAN card applications on Protean (NSDL) and UTIITSL. Convert phone portraits and signatures into crisp JPGs within 20 KB–50 KB limits locally without uploading sensitive ID scans.',
    howToSteps: [
      'Select your portrait photo or switch to Signature Resizer for the black-ink signature scan.',
      'Use the pre-selected PAN NSDL preset (≤50 KB JPG) or adjust custom pixel/KB targets.',
      'Preview dimensions and file size directly inside the browser.',
      'Download your compliant JPG file ready for NSDL or UTIITSL upload.'
    ],
    faqs: [
      {
        question: 'What photo and signature size do NSDL and UTIITSL PAN portals require?',
        answer: 'NSDL (Protean) accepts 3.5x2.5 cm (200 DPI) JPEG photos under 50 KB, while UTIITSL requires 213x213 px (300 DPI) JPEG photos under 30 KB and black-ink signatures under 60 KB.'
      },
      {
        question: 'Is it safe to resize my PAN card photo and signature online here?',
        answer: 'Yes. Unlike server-based tools, everything runs 100% locally in browser memory—your photo and signature never leave your device.'
      },
      {
        question: 'Need to resize your PAN signature separately?',
        answer: 'Use our 140x60 / PAN Signature Resizer preset to whiten grey paper shadows and output crisp black-ink JPGs.'
      }
    ],
    relatedToolNote: 'Works for Protean (NSDL), UTIITSL e-PAN, and PAN correction forms.',
    guideLink: {
      href: 'https://nexilolabs.com/nsdl-utiitsl-pan-card-photo-signature-resize-guide-2026/',
      label: 'NSDL & UTIITSL PAN Card Photo & Signature Size Guide (2026)',
      description: 'Check exact DPI & pixel rules:'
    }
  },
  {
    slug: 'compress-image-to-20kb',
    label: 'Compress Image to 20 KB',
    shortDesc: 'Shrink JPG & WebP photos strictly under 20 KB for forms & portals.',
    eyebrow: 'STRICT 20 KB TARGET COMPRESSOR',
    title: 'Compress Image to 20 KB Online Free — JPG & WebP',
    metaDescription: 'Compress JPG, PNG and WebP photos under 20 KB privately in your browser. Pre-set 20 KB target for govt exam forms, signatures and portals with zero uploads.',
    h1: 'Compress Image to 20 KB Privately.',
    intro: 'Pre-configured with a strict 20 KB target ceiling. Drop oversized phone photos or scans to hit ≤20 KB JPG output cleanly inside your browser without uploading personal files.',
    howToSteps: [
      'Add one or up to 30 JPG, PNG or WebP images from your device.',
      'Keep the pre-set 20 KB target size enabled (or adjust to 15 KB / 18 KB).',
      'Run compression and verify the exact measured KB output on each card.',
      'Download your ≤20 KB JPG files individually or as a ZIP.'
    ],
    faqs: [
      {
        question: 'Can a 3 MB phone photo be compressed under 20 KB cleanly?',
        answer: 'Start by resizing the photo to the required pixel dimensions. Compress it with the 20 KB preset, then zoom in to check small details. A large photo can lose fine detail at this size.'
      },
      {
        question: 'Will the compressed file stay strictly under 20 KB?',
        answer: '20 KB is a maximum target. The output may be smaller. Check the measured size and pixel dimensions before uploading, especially if the form also specifies a minimum size.'
      },
      {
        question: 'Are compressed images stored on any server?',
        answer: 'Never. All compression runs locally inside your browser.'
      }
    ],
    relatedToolNote: 'Built for strict 20 KB signature, thumb impression, and exam form limits.'
  },
  {
    slug: 'compress-image-to-50kb',
    label: 'Compress Image to 50 KB',
    shortDesc: 'Shrink JPG & WebP photos strictly under 50 KB without uploads.',
    eyebrow: 'STRICT 50 KB TARGET COMPRESSOR',
    title: 'Compress Image to 50 KB Online Free — Private JPG Compressor',
    metaDescription: 'Compress JPG, PNG and WebP images under 50 KB privately in your browser. Pre-set 50 KB target for passport photos, KYC documents and portals with zero uploads.',
    h1: 'Compress Image to 50 KB Privately.',
    intro: 'Pre-loaded with a 50 KB target ceiling for passport photos, PAN uploads, banking KYC, and scholarship forms. Compress batches locally in seconds with zero server uploads.',
    howToSteps: [
      'Select up to 30 JPG, PNG or WebP images from your phone or computer.',
      'Keep the pre-configured 50 KB target ceiling enabled.',
      'Click Compress and inspect the measured output size.',
      'Download your ≤50 KB files ready for instant portal upload.'
    ],
    faqs: [
      {
        question: 'How do I prepare a photo for a form that accepts 20 KB to 50 KB?',
        answer: 'Check the format and pixel dimensions on the current form. Start with the 50 KB preset. If the result is below 20 KB, return to the original and try a higher quality setting. Verify both limits before submitting.',
      },
      {
        question: 'Does 50 KB compression work offline inside my browser?',
        answer: 'Yes. Everything runs in local Canvas/browser memory with zero cloud uploads.'
      },
      {
        question: 'Can I compress PNG screenshots to 50 KB JPG?',
        answer: 'Yes. Select JPG output and check the result for readability. JPG does not support transparency, so inspect the background before using the file.'
      }
    ],
    relatedToolNote: 'Ideal for 20 KB–50 KB passport photos, KYC scans, and web thumbnails.'
  },
  {
    slug: 'compress-image-to-100kb',
    label: 'Compress Image to 100 KB',
    shortDesc: 'Shrink JPG, PNG & WebP images strictly under 100 KB offline.',
    eyebrow: 'STRICT 100 KB TARGET COMPRESSOR',
    title: 'Compress Image to 100 KB Online Free — JPG & WebP',
    metaDescription: 'Compress JPG, PNG and WebP photos under 100 KB privately in your browser. Pre-set 100 KB target for govt portals, job forms and PDFs with zero uploads.',
    h1: 'Compress Image to 100 KB Privately.',
    intro: 'Pre-loaded with a 100 KB target ceiling for Aadhaar/KYC scans, scholarship uploads, job applications, and crisp web graphics. Runs 100% locally in your browser with zero file uploads.',
    howToSteps: [
      'Drop up to 30 JPG, PNG or WebP images from your phone or laptop.',
      'Keep the pre-selected 100 KB target ceiling enabled (or adjust anytime).',
      'Click Compress and inspect the exact measured KB size on every card.',
      'Download your ≤100 KB JPG files individually or as a single ZIP.'
    ],
    faqs: [
      {
        question: 'Does compressing an image to 100 KB preserve crisp text and faces?',
        answer: 'Yes. At 100 KB, standard passport photos and A4 document scans remain sharp and readable when exported as JPG.'
      },
      {
        question: 'Can I batch compress multiple photos under 100 KB at once?',
        answer: 'Yes. Drop up to 30 files and compress them together inside your browser with zero server uploads.'
      },
      {
        question: 'Are my documents or ID scans uploaded anywhere?',
        answer: 'Never. All compression runs locally in your browser memory.'
      }
    ],
    relatedToolNote: 'Ideal for 100 KB document scans, passport photos, and job application portals.'
  },
  {
    slug: 'rrb-ntpc-photo-signature-resizer',
    label: 'RRB NTPC UG Signature Resizer',
    shortDesc: 'CEN 07/2025 · JPG signature, 30–49 KB, minimum 140 × 60 px.',
    eyebrow: 'RAILWAY RECRUITMENT BOARD · CEN 07/2025',
    title: 'RRB NTPC UG Signature Resizer | 30–49 KB JPG',
    metaDescription: 'Resize a signature for RRB NTPC Undergraduate CEN 07/2025. Check the 30–49 KB JPG range and minimum 140 × 60 pixels before downloading.',
    h1: 'RRB NTPC UG signature resizer (30–49 KB)',
    intro: 'For CEN 07/2025, use a JPG signature between 30 and 49 KB, at least 140 px wide and 60 px high. This tool handles signatures only. Check your own notice if applying under another CEN.',
    howToSteps: [
      'Select a clear scan with the entire signature visible.',
      'Start with the suggested canvas or change the dimensions.',
      'Click Process and check that the JPG falls within 30–49 KB.',
      'Inspect the downloaded JPG for legibility and complete strokes before submitting it.'
    ],
    faqs: [
      {question:'Is 140 × 60 the exact size?',answer:'These are minimum dimensions. The larger starting canvas is a tool setting, not an official pixel requirement.'},
      {question:'Why is my signature below 30 KB?',answer:'A small or very plain image may compress too much. Try a clearer, larger scan. The tool measures the encoded file using 1 KB = 1,024 bytes.'},
      {question:'Does this preset apply to all railway exams?',answer:'It is specific to NTPC Undergraduate CEN 07/2025. Verify the notification for your recruitment and check the portal preview.'}
    ],
    relatedToolNote: 'A size check cannot guarantee acceptance. Follow the official instructions for signing and scanning.',
    guideLink: {
      href:'https://www.rrbcdg.gov.in/uploads/2025/07-NTPCUG/072025NTPCUG-CEN.pdf#page=23',
      label:'Official RRB NTPC UG CEN 07/2025 (PDF)',
      description:'Check the signature specifications:'
    }
  },
  {
    slug: 'youtube-thumbnail-downloader',
    label: 'YouTube Thumbnail Downloader',
    shortDesc: 'Download HD, Full HD (1280×720), and SD YouTube video thumbnails instantly.',
    eyebrow: 'YOUTUBE THUMBNAIL TOOL',
    title: 'YouTube Thumbnail Downloader (HD 1280×720 & 4K) | Free',
    metaDescription: 'Download any YouTube video or Shorts thumbnail in HD (1280×720), SD, and HQ JPG quality directly in your browser. Paste the YouTube URL and save.',
    h1: 'YouTube Thumbnail Downloader (HD & 4K)',
    intro: 'Paste any YouTube video, Shorts, or live stream URL below to preview and download its official HD (1280×720), SD (640×480), and HQ (480×360) thumbnail images.',
    howToSteps: [
      'Copy the YouTube video or Shorts URL (youtube.com/watch?v=... or youtu.be/...).',
      'Paste the link into the input box and click Fetch Thumbnails.',
      'Preview all available resolutions (MaxRes HD, SD, HQ, MQ).',
      'Click Download on your preferred resolution to save the JPG file.'
    ],
    faqs: [
      { question: 'Is downloading YouTube thumbnails legal?', answer: 'Public YouTube thumbnails are served for preview/embedding. Use downloaded thumbnails for reference, inspiration, or your own videos, and respect creator copyright.' },
      { question: 'Why is MaxRes (1280×720) unavailable for some videos?', answer: 'Older or lower-resolution uploads may not have a 1280×720 thumbnail; in those cases, use the SD (640×480) or HQ (480×360) option.' }
    ],
    relatedToolNote: 'Works with standard YouTube videos, youtu.be short links, and YouTube Shorts URLs.'
  },
  {
    slug: 'social-media-banner-resizer',
    label: 'Social Banner & DP Resizer',
    shortDesc: 'Resize YouTube banners, LinkedIn covers, Instagram posts & profile DPs.',
    eyebrow: 'SOCIAL MEDIA RESIZER',
    title: 'YouTube, Instagram & LinkedIn Banner & DP Resizer | Free',
    metaDescription: 'Resize images for YouTube Channel Banner (2560×1440), LinkedIn Cover (1584×396), Instagram Post/Story, and Profile DP (400×400) 100% in your browser.',
    h1: 'YouTube, Instagram & LinkedIn Banner & DP Resizer',
    intro: 'Pick a social media preset below, drop your image, and download a crisp PNG or JPG sized to exact platform dimensions—100% locally in your browser.',
    howToSteps: [
      'Select your target platform preset (YouTube Banner, LinkedIn Cover, Instagram Post/Story, or Profile DP).',
      'Upload or drop your image (never leaves your browser).',
      'Click Resize & Download to export at exact pixel dimensions.'
    ],
    faqs: [
      { question: 'What is the exact YouTube channel banner size?', answer: 'YouTube recommends 2560 × 1440 pixels (16:9) with a 1546 × 423 safe area in the center.' },
      { question: 'What is the LinkedIn profile banner size?', answer: 'LinkedIn personal profile cover banners use 1584 × 396 pixels (4:1 aspect ratio).' }
    ],
    relatedToolNote: '100% client-side canvas resizing with zero server uploads.'
  },
  {
    slug: 'qr-code-generator',
    label: 'QR Code Generator',
    shortDesc: 'Create crisp, scannable PNG & SVG QR codes for URLs and text.',
    eyebrow: 'INSTANT QR GENERATOR',
    title: 'Free QR Code Generator (PNG & SVG) | No Signup',
    metaDescription: 'Generate high-resolution QR codes for websites, UPI links, or text 100% in your browser. Download crisp PNG or SVG with zero watermarks.',
    h1: 'Free QR Code Generator (PNG & SVG)',
    intro: 'Enter any website URL or text below to generate a clean, high-contrast QR code instantly in your browser—zero tracking, zero expiration, zero watermarks.',
    howToSteps: [
      'Type or paste your website URL or text.',
      'Choose foreground/background colors if needed.',
      'Download the crisp PNG image directly.'
    ],
    faqs: [
      { question: 'Do these QR codes expire?', answer: 'No. Static QR codes encode your URL directly and never expire.' },
      { question: 'Is my URL or text sent to any server?', answer: 'No. The QR matrix is rendered locally in your browser.' }
    ],
    relatedToolNote: 'Ideal for business cards, flyers, menus, and product packaging.'
  },
  {
    slug: 'favicon-generator',
    label: 'Favicon Generator',
    shortDesc: 'Generate 16×16, 32×32, 180×180 & 512×512 PNG favicons from any image.',
    eyebrow: 'WEBSITE FAVICON TOOL',
    title: 'Free Favicon Generator (16×16, 32×32, 180×180, 512×512) | PNG',
    metaDescription: 'Convert any logo or image into standard website favicon sizes (16×16, 32×32, Apple Touch 180×180, PWA 512×512) locally in your browser.',
    h1: 'Website Favicon Generator (All Standard Sizes)',
    intro: 'Upload your square logo or icon to generate crisp 16×16, 32×32, 180×180 (Apple Touch Icon), and 512×512 (PWA) PNG favicons in one click.',
    howToSteps: [
      'Drop your logo or square icon (PNG, JPG, SVG, or WebP).',
      'Preview all four standard favicon sizes.',
      'Download individual PNGs for your website <head>.'
    ],
    faqs: [
      { question: 'Which favicon sizes do modern websites need?', answer: 'Include 32×32 for browser tabs, 180×180 for iOS Apple Touch Icon, and 512×512 for Android/PWA manifests.' }
    ],
    relatedToolNote: 'Runs 100% locally in your browser with transparent PNG support.'
  },
  {
    slug: 'signature-resizer-300x100',
    label: '300×100 Signature Resizer',
    shortDesc: 'Fix “signature must be at least 300px width and 100px height” upload errors cleanly.',
    eyebrow: '300×100 PIXEL MINIMUM PRESET',
    title: 'Signature Resizer 300×100 px (Min Width & Height JPG)',
    metaDescription: 'Fix “signature must be at least 300px width and 100px height” errors. Resize any sign image to 300×100 px (≤50 KB JPG) on crisp white paper privately.',
    h1: 'Resize Signature to 300×100 Pixels (Min Width & Height)',
    intro: 'Pre-configured for portals rejecting scans with “signature must be at least 300px width and 100px height.” Drop your photo or scan to fit cleanly onto a 300×100 pixel white-background JPG under 50 KB without uploading personal documents.',
    howToSteps: [
      'Select your photographed or scanned signature image directly from your device.',
      'Keep the pre-selected 300×100px Signature (≤50KB) preset and Clean Paper Background enabled.',
      'Click Process to scale your complete signature onto a crisp 300×100 pixel white canvas.',
      'Verify the final pixel dimensions and KB size before uploading to your application portal.'
    ],
    faqs: [
      {
        question: 'How do I fix “signature must be at least 300px width and 100px height”?',
        answer: 'Drop your signature scan into this sign image resizer and keep the pre-selected 300×100px preset. Click Process to export a clean white-paper JPG measuring exactly 300 pixels wide by 100 pixels tall.'
      },
      {
        question: 'What if my portal allows larger dimensions than 300×100 pixels?',
        answer: 'If your form specifies a minimum of 300×100 px with a higher maximum, pick Custom in the preset selector and increase both values proportionally (for example 450×150 px) while checking the maximum KB ceiling.'
      },
      {
        question: 'Will resizing to 300×100 px stretch or clip my handwriting?',
        answer: 'No. The tool uses aspect-preserving contain scaling onto a solid white background, so every ink stroke stays proportional and visible inside the 300×100 frame.'
      },
      {
        question: 'Is my signature uploaded to any server during resizing?',
        answer: 'Never. All resizing, white-paper cleanup, and JPG compression run strictly inside your own browser tab with zero server uploads.'
      }
    ],
    relatedToolNote: 'Solves minimum 300px × 100px signature validation checks on job, admission, KYC, and government portals.',
    guideLink: {
      href: 'https://nexilolabs.com/ssc-cgl-upsc-gate-photo-signature-size-guide-2026/',
      label: '2026 Photo & Signature Size Rules Guide',
      description: 'Need pixel & KB rules for another exam or portal?'
    }
  }
];

export const getExtraToolBySlug = (slug: string) => extraTools.find(t => t.slug === slug);

export interface ExtraToolPage {
  slug:
    | 'compress-image'
    | 'resize-image'
    | 'svg-to-png'
    | 'remove-exif'
    | 'passport-photo-resizer'
    | 'signature-resizer'
    | 'crop-image';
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
    shortDesc: 'Shrink JPG, PNG & WebP to exact 20KB, 50KB, 100KB limits locally.',
    eyebrow: 'EXACT KB IMAGE COMPRESSOR',
    title: 'Compress Image to Exact KB (20KB, 50KB, 100KB) — Private | ToolValueLab Images',
    metaDescription: 'Compress JPG, PNG and WebP images to exact file sizes like 20KB, 50KB or 100KB privately in your browser. Batch ZIP download with zero server uploads.',
    h1: 'Compress images to exact KB. On your device.',
    intro: 'Reduce image file sizes for online portals, email limits and web pages without uploading photos. Use the quality slider or target exact KB presets like 20 KB, 50 KB and 100 KB.',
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
    title: 'SVG to PNG Converter — Crisp 2x & 4x Export, No Upload | ToolValueLab Images',
    metaDescription: 'Convert SVG vector files to high-resolution transparent PNG or JPG images locally in your browser. Pick 1x to 4x DPI scale with zero server uploads.',
    h1: 'Convert SVG to high-DPI PNG locally.',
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
        question: 'Why export at 2x, 3x or 4x scale?',
        answer: 'Many websites, presentations and app stores look blurry with standard 1x icons. Scaling SVG vectors at 2x or 4x rasterizes crisp pixel detail without jagged edges.'
      },
      {
        question: 'Are external remote fonts or scripts inside SVGs executed?',
        answer: 'No. For safety and offline speed, active script elements are stripped and vector graphics render strictly as local static image markup inside your browser.'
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
    title: 'Signature Resizer & Sign Size Converter (140x60px, 10–20 KB)',
    metaDescription: 'Free online sign size converter: resize signatures to exact 140x60 pixels in 20 KB or 280x80px under 50 KB for SSC, IBPS, GATE and PAN forms offline.',
    h1: 'Signature Resizer & Sign Size Converter: 140×60px in 10–20 KB.',
    intro: 'Exam and PAN application forms reject blurry or oversized phone scans of signatures. Fit your signature cleanly inside 140x60 px, 280x80 px or PAN 4.5x2 cm without clipping ink strokes, lighten grey paper shadows, and hit strict 20 KB caps locally.',
    howToSteps: [
      'Select your photographed or scanned signature image from your device.',
      'Choose a portal preset (SSC/IBPS 140x60px, GATE/NEET 280x80px, PAN 4.5x2cm, or Custom).',
      'Leave Clean Paper Background enabled to brighten dark mobile shadows onto crisp white paper.',
      'Download your crisp JPG signature well inside the portal KB ceiling.'
    ],
    faqs: [
      {
        question: 'How do I resize a signature to 140x60 pixels under 20 KB?',
        answer: 'Select the SSC / IBPS (140x60 px, ≤20 KB) preset, keep Clean Paper Background enabled if your phone photo looks dim, and click Process. Your whole signature fits inside a 140x60 white canvas cleanly.'
      },
      {
        question: 'Can I use this sign size converter for NSDL/UTIITSL PAN and GATE 280x80px?',
        answer: 'Yes. Switch the preset to PAN (4.5x2 cm) or GATE/NEET (280x80 px) to hit exact portal pixel dimensions and 10 KB–60 KB limits in one click.'
      },
      {
        question: 'Why do portals reject 140x60 pixel signatures even when the file is under 20 KB?',
        answer: 'Common rejections happen due to PNG format instead of JPG, dark grey phone-camera backgrounds, or signing in ALL CAPITAL letters. Export as JPG with Clean Paper Background enabled.'
      },
      {
        question: 'Will Clean Fit crop off the edges of my signature?',
        answer: 'No. Unlike portrait crops, the Signature Resizer uses aspect-preserving contain scaling onto a solid white background so every stroke stays intact.'
      },
      {
        question: 'Is uploading my personal signature safe?',
        answer: 'Nothing is uploaded anywhere. All processing happens strictly inside browser memory on your computer or smartphone.'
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
    title: 'Crop Image Online Free — 1:1, 16:9, 4:5 & 9:16 Ratio Presets | ToolValueLab Images',
    metaDescription: 'Crop JPG, PNG and WebP images to exact 1:1 square, 4:5 Instagram, 16:9 YouTube, 9:16 Reels or custom pixel dimensions locally with batch ZIP export.',
    h1: 'Crop photos to exact ratios in-browser.',
    intro: 'Frame multiple photos uniformly for social feeds, thumbnails, e-commerce product squares or vertical Reels without stretching subjects or uploading originals.',
    howToSteps: [
      'Add up to 30 JPG, PNG or WebP images directly from your device.',
      'Pick a framing preset (1:1 Square, 4:5 Portrait, 16:9 Widescreen, 9:16 Story) or custom pixels.',
      'Choose PNG, JPG or WebP output format depending on transparency or size needs.',
      'Run cropping locally and download individual images or a single ZIP archive.'
    ],
    faqs: [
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
      }
    ],
    relatedToolNote: 'Ideal for consistent product cards, YouTube thumbnails, Instagram carousels and social headers.'
  }
];

export const getExtraToolBySlug = (slug: string) => extraTools.find(t => t.slug === slug);

export interface ExtraToolPage {
  slug: 'compress-image' | 'resize-image' | 'svg-to-png' | 'remove-exif';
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
    title: 'Resize Image Online Free — Custom Pixels, Aspect Lock & Presets | ToolValueLab Images',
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
  }
];

export const getExtraToolBySlug = (slug: string) => extraTools.find(t => t.slug === slug);

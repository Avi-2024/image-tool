import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import ExifScrubberWorkspace from '@/components/tools/ExifScrubberWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('remove-exif')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function RemoveExifPage() {
  return <ExtraToolRoute tool={tool} workspace={<ExifScrubberWorkspace />} />;
}

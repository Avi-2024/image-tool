import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import YoutubeThumbnailWorkspace from '@/components/tools/YoutubeThumbnailWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('youtube-thumbnail-downloader')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function YoutubeThumbnailPage() {
  return <ExtraToolRoute tool={tool} workspace={<YoutubeThumbnailWorkspace />} />;
}

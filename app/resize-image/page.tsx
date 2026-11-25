import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import ResizeWorkspace from '@/components/tools/ResizeWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('resize-image')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function ResizeImagePage() {
  return <ExtraToolRoute tool={tool} workspace={<ResizeWorkspace />} />;
}

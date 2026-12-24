import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import FaviconWorkspace from '@/components/tools/FaviconWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('favicon-generator')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function FaviconPage() {
  return <ExtraToolRoute tool={tool} workspace={<FaviconWorkspace />} />;
}

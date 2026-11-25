import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import CompressWorkspace from '@/components/tools/CompressWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('compress-image')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function CompressImagePage() {
  return <ExtraToolRoute tool={tool} workspace={<CompressWorkspace />} />;
}

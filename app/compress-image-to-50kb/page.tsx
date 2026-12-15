import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import CompressWorkspace from '@/components/tools/CompressWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('compress-image-to-50kb')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function CompressImageTo50KbPage() {
  return <ExtraToolRoute tool={tool} workspace={<CompressWorkspace initialTargetKb={50} />} />;
}

import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import SvgConverterWorkspace from '@/components/tools/SvgConverterWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('svg-to-png')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function SvgToPngPage() {
  return <ExtraToolRoute tool={tool} workspace={<SvgConverterWorkspace />} />;
}

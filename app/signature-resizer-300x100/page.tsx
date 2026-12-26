import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import FittedToolWorkspace from '@/components/tools/FittedToolWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('signature-resizer-300x100')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function SignatureResizer300x100Page() {
  return <ExtraToolRoute tool={tool} workspace={<FittedToolWorkspace mode="signature" initialPresetId="min-300x100" />} />;
}

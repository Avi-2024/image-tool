import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import FittedToolWorkspace from '@/components/tools/FittedToolWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('signature-resizer-140x60-20kb')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function SignatureResizer140x60Page() {
  return <ExtraToolRoute tool={tool} workspace={<FittedToolWorkspace mode="signature" initialPresetId="ssc-sign" />} />;
}

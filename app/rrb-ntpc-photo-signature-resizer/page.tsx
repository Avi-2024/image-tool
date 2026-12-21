import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import FittedToolWorkspace from '@/components/tools/FittedToolWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('rrb-ntpc-photo-signature-resizer')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function RrbNtpcPhotoSignatureResizerPage() {
  return <ExtraToolRoute tool={tool} workspace={<FittedToolWorkspace mode="signature" initialPresetId="rrb-ug-07" />} />;
}

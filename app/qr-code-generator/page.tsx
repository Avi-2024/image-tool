import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import QrCodeWorkspace from '@/components/tools/QrCodeWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('qr-code-generator')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function QrCodePage() {
  return <ExtraToolRoute tool={tool} workspace={<QrCodeWorkspace />} />;
}

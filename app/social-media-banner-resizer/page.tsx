import ExtraToolRoute from '@/components/tools/ExtraToolRoute';
import SocialBannerWorkspace from '@/components/tools/SocialBannerWorkspace';
import { getExtraToolBySlug } from '@/config/extra-tools';
import { pageMetadata } from '@/lib/seo/metadata';

const tool = getExtraToolBySlug('social-media-banner-resizer')!;
export const metadata = pageMetadata(tool.title, tool.metaDescription, `/${tool.slug}/`);

export default function SocialBannerPage() {
  return <ExtraToolRoute tool={tool} workspace={<SocialBannerWorkspace />} />;
}

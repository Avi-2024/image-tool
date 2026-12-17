import type { Metadata } from 'next';
import { site } from '@/config/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL(site.url),title:'ToolValueLab Images — Private image conversion',description:'Convert JPG, PNG and WebP images directly in your browser. No image uploads, no account, real downloads.',icons:{icon:'/favicon.svg'},openGraph:{type:'website',siteName:site.name,title:'ToolValueLab Images — Private image conversion',description:'Your images. Your device. Your next format.'},robots:{index:site.indexable,follow:true},verification:{google:site.googleVerification||undefined}};
const themeScript=`try{var t=localStorage.getItem('pixelconvert-theme');document.documentElement.dataset.theme=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}`;
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7565150478866122" crossOrigin="anonymous"/><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>;}

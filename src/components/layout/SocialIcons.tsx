import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function YoutubeIcon({ size = 18, ...props }: IconProps) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z" /></svg>;
}

function InstagramIcon({ size = 18, ...props }: IconProps) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" stroke="none" /></svg>;
}

function BlogIcon({ size = 18, ...props }: IconProps) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}><path d="M4 4.5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.2L12 20l-1.8-2.5H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" /><text x="12" y="13.6" textAnchor="middle" fontSize="6.4" fontWeight="800" fontFamily="Arial, sans-serif" fill="var(--social-icon-bg, #fff)">blog</text></svg>;
}

function ChatIcon({ size = 18, ...props }: IconProps) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}><path d="M12 3C6.5 3 2 6.6 2 11.1c0 2.4 1.3 4.6 3.4 6.1L4.6 21l4.2-2.3c1 .3 2.1.4 3.2.4 5.5 0 10-3.6 10-8S17.5 3 12 3Z" /><circle cx="7.8" cy="11.1" r="1.2" fill="var(--social-icon-bg, #fff)" /><circle cx="12" cy="11.1" r="1.2" fill="var(--social-icon-bg, #fff)" /><circle cx="16.2" cy="11.1" r="1.2" fill="var(--social-icon-bg, #fff)" /></svg>;
}

export const socialLinks = [
  { key: "youtube", label: "아리모리 앙상블 유튜브", href: "https://www.youtube.com/@arimoriensemble", external: true, Icon: YoutubeIcon },
  { key: "instagram", label: "아리모리 앙상블 인스타그램", href: "https://www.instagram.com/arimori_fusionensemble", external: true, Icon: InstagramIcon },
  { key: "blog", label: "아리모리 앙상블 네이버 블로그", href: "https://blog.naver.com/arimori-ensemble", external: true, Icon: BlogIcon },
  { key: "contact", label: "공연 문의", href: "/contact", external: false, Icon: ChatIcon },
] as const;

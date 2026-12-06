"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { socialLinks } from "@/components/layout/SocialIcons";
import { usesPcSiteChrome } from "@/components/layout/SiteHeader";

export function SiteFooter() {
  const pathname = usePathname();
  if (!usesPcSiteChrome(pathname)) return null;

  return (
    <footer className="pc-footer">
      <div className="pc-footer__inner">
        <div className="pc-footer__info">
          <img className="pc-footer__logo" src="/arimori%20logo.webp" alt="아리모리앙상블" width={2647} height={1167} loading="lazy" />
          <p className="pc-footer__name"><strong>아리모리앙상블</strong><span aria-hidden="true">|</span>대표 강수민</p>
          <p>
            이메일 <a href="mailto:arimori-ensemble@naver.com">arimori-ensemble@naver.com</a>
            <span aria-hidden="true">|</span>
            공연문의 <a href="tel:+821025829969">010-2582-9969</a>
          </p>
          <p className="pc-footer__copyright">Copyright © 아리모리앙상블. ALL RIGHTS RESERVED.</p>
        </div>

        <div className="pc-footer__social">
          {socialLinks.map(({ key, label, href, external, Icon }) => external ? (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon /></a>
          ) : (
            <Link key={key} href={href} aria-label={label} title={label}><Icon /></Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

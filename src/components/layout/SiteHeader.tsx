"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { socialLinks } from "@/components/layout/SocialIcons";

export const pcMenu = [
  { href: "/", label: "HOME", english: "HOME" },
  { href: "/about", label: "아리모리앙상블", english: "Arimori Ensemble" },
  { href: "/schedule", label: "공연일정", english: "Schedule" },
  { href: "/videos", label: "공연영상", english: "Performance Film" },
  { href: "/contact", label: "공연문의", english: "Contact" },
] as const;

/** PC 홈페이지형 헤더/푸터를 사용하지 않고 기존 모바일 틀을 유지하는 경로 */
export function usesPcSiteChrome(pathname: string) {
  return !["/admin", "/event", "/offline"].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOverHero, setIsOverHero] = useState(true);

  useEffect(() => {
    if (!isHome) return;
    const scroller = document.querySelector<HTMLElement>(".site-shell");
    if (!scroller) return;
    const update = () => setIsOverHero(scroller.scrollTop < 60);
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  if (!usesPcSiteChrome(pathname)) return null;

  const transparent = isHome && isOverHero;

  return (
    <header className={`pc-header${transparent ? " is-transparent" : ""}`}>
      <div className="pc-header__inner">
        <Link href="/" className="pc-header__logo" aria-label="아리모리앙상블 홈">
          <img src="/arimori%20logo.webp" alt="아리모리앙상블" width={2647} height={1167} />
        </Link>

        <nav className="pc-header__nav" aria-label="주요 메뉴">
          {pcMenu.map(({ href, label, english }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link key={href} href={href} className={`pc-header__link${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined}>
                <span className="pc-header__label">{label}</span>
                <span className="pc-header__english" aria-hidden="true">{english}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pc-header__social">
          {socialLinks.map(({ key, label, href, external, Icon }) => external ? (
            <a key={key} className={`pc-social pc-social--${key}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon /></a>
          ) : (
            <Link key={key} className={`pc-social pc-social--${key}`} href={href} aria-label={label} title={label}><Icon /></Link>
          ))}
        </div>
      </div>
    </header>
  );
}

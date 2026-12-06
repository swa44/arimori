"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

type HeroSliderProps = {
  slides: string[];
  kicker: string;
  title: string;
  subtitle: string;
};

const fallbackSlides = ["/images/arimori-og.jpg"];
const SLIDE_INTERVAL = 5000;

export function HeroSlider({ slides, kicker, title, subtitle }: HeroSliderProps) {
  const images = slides.length ? slides : fallbackSlides;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (images.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % images.length), SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [images.length, paused]);

  function scrollToContent() {
    const scroller = document.querySelector<HTMLElement>(".site-shell");
    const target = document.querySelector<HTMLElement>(".home-body");
    if (!scroller || !target) return;
    scroller.scrollTo({ top: target.offsetTop - 100, behavior: "smooth" });
  }

  return (
    <section className="pc-hero" aria-roledescription="carousel" aria-label="아리모리앙상블 공연 사진" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="pc-hero__slides">
        {images.map((src, index) => (
          <img
            key={`${src}-${index}`}
            className={`pc-hero__slide${index === current ? " is-active" : ""}`}
            src={src}
            alt=""
            aria-hidden={index !== current}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <div className="pc-hero__shade" aria-hidden="true" />

      <div className="pc-hero__content">
        <p className="pc-hero__kicker">{kicker}</p>
        <h1 className="pc-hero__title">
          {title}
          <span>{subtitle}</span>
        </h1>
      </div>

      <button type="button" className="pc-hero__scroll" onClick={scrollToContent} aria-label="아래 내용 보기">
        <span aria-hidden="true" />
      </button>

      {images.length > 1 && (
        <div className="pc-hero__dots" role="tablist" aria-label="슬라이드 선택">
          {images.map((src, index) => (
            <button
              key={`${src}-dot-${index}`}
              type="button"
              role="tab"
              aria-selected={index === current}
              aria-label={`${index + 1}번째 사진`}
              className={index === current ? "is-active" : ""}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

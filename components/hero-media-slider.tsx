"use client";

import { useEffect, useRef, useState } from "react";

export type HeroSlide = {
  name: string;
  location: string;
  video: string;
  poster: string;
};

export function HeroMediaSlider({ slides }: { slides: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index !== activeIndex || reduceMotion) {
        video.pause();
        return;
      }

      video.currentTime = 0;
      void video.play().catch(() => undefined);
    });

    if (reduceMotion) return;
    const fallbackTimer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 10_000);

    return () => window.clearTimeout(fallbackTimer);
  }, [activeIndex, slides.length]);

  const showNext = () => setActiveIndex((current) => (current + 1) % slides.length);

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <img className="hero-media-fallback" src={slides[activeIndex].poster} alt="" />
        {slides.map((slide, index) => (
          <video
            key={slide.video}
            ref={(element) => { videoRefs.current[index] = element; }}
            className={`hero-video${index === activeIndex ? " is-active" : ""}`}
            muted
            playsInline
            preload={index === 0 ? "auto" : "metadata"}
            poster={slide.poster}
            onEnded={index === activeIndex ? showNext : undefined}
          >
            <source src={slide.video} type="video/mp4" />
          </video>
        ))}
      </div>
      <div className="hero-slide-nav" aria-label="Empreendimentos em destaque">
        <div className="hero-slide-name" aria-live="polite">
          <strong>{slides[activeIndex].name}</strong>
          <span>{slides[activeIndex].location}</span>
        </div>
        <div className="hero-slide-controls">
          <span>0{activeIndex + 1}</span>
          <div>
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                className={index === activeIndex ? "is-active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={slide.name}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
          <span>0{slides.length}</span>
        </div>
      </div>
    </>
  );
}

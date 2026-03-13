"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface ImageSliderProps {
  images: { src: string; alt: string }[];
  intervalDelay?: number;
}

export default function ImageSlider({ images, intervalDelay = 5000 }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1 || paused) return;
    const interval = setInterval(next, intervalDelay);
    return () => clearInterval(interval);
  }, [images.length, intervalDelay, paused, next]);

  if (images.length === 0) return null;

  return (
    <>
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${
            i === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={i === 0}
        />
      ))}

      {/* Subtle dark overlay for aesthetic */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F1A]/40 via-transparent to-transparent z-10 pointer-events-none" />

      {/* Dot navigation */}
      {images.length > 1 && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Resim ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "w-5 h-1.5 bg-[#8A8F9B]"
                  : "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[rgba(255,255,255,0.08)] z-20">
        <div
          className="h-full bg-[#8A8F9B] transition-all ease-linear"
          style={{
            width: `${((currentIndex + 1) / images.length) * 100}%`,
            transitionDuration: `${intervalDelay}ms`,
          }}
        />
      </div>
    </>
  );
}

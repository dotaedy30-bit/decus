import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconChevronLeft, IconChevronRight } from './Icons';
import type { CarouselSlide } from '../data/carousel';
import styles from './Carousel.module.css';

interface CarouselProps {
  slides: CarouselSlide[];
  interval?: number;
}

export const Carousel: React.FC<CarouselProps> = ({ slides, interval = 5000 }) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchRef = useRef({ startX: 0, endX: 0 });

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, interval);
  }, [slides.length, interval]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPaused) startTimer();
    else stopTimer();
    return stopTimer;
  }, [isPaused, startTimer, stopTimer]);

  const goTo = (index: number) => {
    setCurrent(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), interval);
  };

  const goNext = () => goTo((current + 1) % slides.length);
  const goPrev = () => goTo((current - 1 + slides.length) % slides.length);

  const handlePointerDown = (e: React.PointerEvent) => {
    touchRef.current.startX = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    touchRef.current.endX = e.clientX;
    const diff = touchRef.current.startX - touchRef.current.endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  if (!slides.length) return null;

  const slide = slides[current];

  return (
    <div
      className={styles.carousel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.slide}>
        <img
          src={slide.image}
          alt={slide.title}
          className={styles.image}
          decoding="async"
        />
        <div className={styles.overlay}>
          <h2 className={styles.title}>{slide.title}</h2>
          <p className={styles.subtitle}>{slide.subtitle}</p>
          <p className={styles.price}>{slide.price}</p>
          <button
            className={styles.cta}
            onClick={() => navigate(slide.link)}
            type="button"
          >
            {slide.action}
          </button>
        </div>
      </div>

      <button
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={goPrev}
        aria-label="Anterior"
        type="button"
      >
        <IconChevronLeft size={24} />
      </button>
      <button
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={goNext}
        aria-label="Proximo"
        type="button"
      >
        <IconChevronRight size={24} />
      </button>

      <div className={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            type="button"
          />
        ))}
      </div>
    </div>
  );
};

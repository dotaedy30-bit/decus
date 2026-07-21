import { useEffect, useState, useRef } from 'react';
import styles from './SplashScreen.module.css';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fading, setFading] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dotTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = 4500;
    const fadeDuration = 500;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!prefersReduced) {
      dotTimerRef.current = setInterval(() => {
        setActiveDot(prev => (prev + 1) % 4);
      }, 500);
    } else {
      setActiveDot(0);
    }

    timerRef.current = setTimeout(() => {
      setFading(true);
      finishTimerRef.current = setTimeout(() => {
        onFinish();
      }, fadeDuration);
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
      if (dotTimerRef.current) clearInterval(dotTimerRef.current);
      document.body.style.overflow = previousOverflow;
    };
  }, [onFinish]);

  return (
    <div className={`${styles.overlay} ${fading ? styles.fadeOut : ''}`}>
      <div className={styles.content}>
        <div className={styles.logoWrapper}>
          <img
            src="/icons/decus-icon-512.png"
            alt="Decus"
            className={styles.logoImage}
            width={140}
            height={140}
          />
        </div>
        <h1 className={styles.brandName}>Decus</h1>
        <p className={styles.message}>
          Carregando os melhores produtos de beleza para voc&ecirc;
        </p>
        <div className={styles.dots}>
          {[0, 1, 2, 3].map(i => (
            <span
              key={i}
              className={`${styles.dot} ${i === activeDot ? styles.dotActive : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { DecusLogoSymbol } from './DecusLogo';
import styles from './ImageWithFallback.module.css';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ src, alt, className }) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const combinedClass = [styles.container, className].filter(Boolean).join(' ');

  return (
    <div className={combinedClass}>
      {status !== 'loaded' && (
        <div className={styles.placeholder}>
          <DecusLogoSymbol size={32} />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${styles.image} ${status === 'loaded' ? styles.visible : styles.hidden}`}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </div>
  );
};

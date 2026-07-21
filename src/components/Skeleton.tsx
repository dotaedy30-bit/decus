import React from 'react';
import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  count?: number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '16px',
  borderRadius = 'var(--radius-sm)',
  count = 1,
  className,
}) => {
  const combinedClass = [styles.skeleton, className].filter(Boolean).join(' ');

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={combinedClass}
          style={{
            width,
            height,
            borderRadius,
            marginBottom: i < count - 1 ? 'var(--space-sm)' : undefined,
          }}
        />
      ))}
    </>
  );
};

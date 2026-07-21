import React from 'react';
import { IconAlertCircle } from './Icons';
import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <IconAlertCircle size={32} />
      </div>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry} type="button">
          Tentar novamente
        </button>
      )}
    </div>
  );
};

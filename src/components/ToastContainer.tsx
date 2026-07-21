import React from 'react';
import { IconX, IconCheck, IconAlertCircle } from './Icons';
import { useUIStore } from '../context/uiStore';
import styles from './Toast.module.css';

const iconMap = {
  success: <IconCheck size={18} />,
  error: <IconAlertCircle size={18} />,
  info: <IconAlertCircle size={18} />,
};

export const ToastContainer: React.FC = () => {
  const toasts = useUIStore(s => s.toasts);
  const removeToast = useUIStore(s => s.removeToast);

  if (!toasts.length) return null;

  return (
    <div className={styles.container}>
      {toasts.map(toast => (
        <div key={toast.id} className={`${styles.toast} ${styles[toast.type]}`}>
          <span className={styles.icon}>{iconMap[toast.type]}</span>
          <span className={styles.message}>{toast.message}</span>
          <button
            className={styles.close}
            onClick={() => removeToast(toast.id)}
            aria-label="Fechar"
            type="button"
          >
            <IconX size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

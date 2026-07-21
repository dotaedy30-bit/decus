import type { OrderStatus } from '../../types';
import styles from './OrderTimeline.module.css';

interface OrderTimelineProps {
  status: OrderStatus;
}

const steps: { key: OrderStatus; label: string }[] = [
  { key: 'confirmed', label: 'Pedido confirmado' },
  { key: 'preparing', label: 'Em preparacao' },
  { key: 'ready', label: 'Pronto para retirada' },
  { key: 'delivering', label: 'Saiu para entrega' },
  { key: 'delivered', label: 'Entregue' },
];

const statusOrder: OrderStatus[] = ['confirmed', 'preparing', 'ready', 'delivering', 'delivered'];

function getActiveIndex(status: OrderStatus): number {
  return statusOrder.indexOf(status);
}

export default function OrderTimeline({ status }: OrderTimelineProps) {
  const activeIndex = getActiveIndex(status);

  return (
    <div className={styles.timeline}>
      {steps.map((step, index) => {
        const isCompleted = index < activeIndex;
        const isCurrent = index === activeIndex;
        const isFuture = index > activeIndex;

        let stepClass = styles.step;
        if (isCompleted) stepClass += ` ${styles.completed}`;
        if (isCurrent) stepClass += ` ${styles.current}`;
        if (isFuture) stepClass += ` ${styles.future}`;

        if (step.key === 'ready' && status === 'delivering') {
          stepClass += ` ${styles.completed}`;
        }
        if (step.key === 'delivering' && status === 'ready') {
          stepClass += ` ${styles.current}`;
        }

        return (
          <div key={step.key} className={stepClass}>
            <div className={styles.dot} />
            {index < steps.length - 1 && <div className={styles.line} />}
            <span className={styles.label}>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}

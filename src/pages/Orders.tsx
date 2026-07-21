import { useMemo } from 'react';
import { useOrderStore } from '../context/orderStore';
import { formatPrice, formatDate } from '../utils/format';
import OrderTimeline from '../features/orders/OrderTimeline';
import styles from './Orders.module.css';

const statusLabel: Record<string, string> = {
  confirmed: 'Pedido confirmado',
  preparing: 'Em preparacao',
  ready: 'Pronto para retirada',
  delivering: 'Saiu para entrega',
  delivered: 'Entregue',
};

export default function Orders() {
  const orders = useOrderStore(s => s.orders);

  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [orders]);

  if (sortedOrders.length === 0) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Meus Pedidos</h1>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <p className={styles.emptyText}>Voce ainda nao fez nenhum pedido.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Meus Pedidos</h1>
      <div className={styles.list}>
        {sortedOrders.map(order => (
          <div key={order.id} className={styles.orderCard}>
            <div className={styles.orderHeader}>
              <div>
                <p className={styles.orderNumber}>{order.number}</p>
                <p className={styles.orderDate}>{formatDate(order.date)}</p>
              </div>
              <span className={`${styles.statusBadge} ${styles[`status_${order.status}`] || ''}`}>
                {statusLabel[order.status] || order.status}
              </span>
            </div>

            <div className={styles.orderProducts}>
              {order.items.map(item => (
                <div key={item.product.id} className={styles.productRow}>
                  <div className={styles.productImage}>
                    <img src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className={styles.productInfo}>
                    <p className={styles.productName}>{item.product.name}</p>
                    <p className={styles.productQty}>Qtd: {item.quantity}</p>
                  </div>
                  <p className={styles.productPrice}>{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className={styles.orderTotals}>
              <div className={styles.totalLine}>
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className={styles.totalLine}>
                <span>Taxa de entrega</span>
                <span>{order.deliveryFee === 0 ? 'Gratis' : formatPrice(order.deliveryFee)}</span>
              </div>
              <div className={`${styles.totalLine} ${styles.totalFinal}`}>
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>

            <div className={styles.orderMeta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Pagamento</span>
                <span className={styles.metaValue}>
                  {order.paymentMethod === 'pix' ? 'Pix' : 'Cartao'}
                </span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Entrega</span>
                <span className={styles.metaValue}>
                  {order.deliveryMethod === 'delivery' ? 'Entrega' : 'Retirada'}
                </span>
              </div>
            </div>

            <div className={styles.timelineWrapper}>
              <OrderTimeline status={order.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

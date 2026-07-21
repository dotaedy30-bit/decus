import type { CartItem } from '../../types';
import { useCartStore } from '../../context/cartStore';
import { formatPrice } from '../../utils/format';
import { IconX, IconPlusCircle } from '../../components/Icons';
import styles from './CartItemRow.module.css';

interface CartItemRowProps {
  item: CartItem;
}

export default function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className={styles.row}>
      <div className={styles.imageWrapper}>
        <img src={item.product.image} alt={item.product.name} className={styles.image} />
      </div>
      <div className={styles.details}>
        <h4 className={styles.name}>{item.product.name}</h4>
        <p className={styles.unitPrice}>{formatPrice(item.product.price)}</p>
        <div className={styles.actions}>
          <div className={styles.quantity}>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              aria-label="Diminuir quantidade"
            >
              -
            </button>
            <span className={styles.qtyValue}>{item.quantity}</span>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              aria-label="Aumentar quantidade"
            >
              <IconPlusCircle size={16} />
            </button>
          </div>
          <p className={styles.total}>{formatPrice(item.product.price * item.quantity)}</p>
        </div>
      </div>
      <button
        type="button"
        className={styles.remove}
        onClick={() => removeItem(item.product.id)}
        aria-label="Remover item"
      >
        <IconX size={18} />
      </button>
    </div>
  );
}

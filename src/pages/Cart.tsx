import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { EmptyState } from '../components/EmptyState';
import { IconCart, IconMinus, IconPlus, IconTrash2, IconStore, IconTruck } from '../components/Icons';
import { formatPrice } from '../utils/format';
import { useCartStore } from '../context/cartStore';
import type { DeliveryMethod, Address } from '../types';
import styles from './Cart.module.css';

const defaultAddress: Address = {
  street: '', number: '', neighborhood: '', city: '', complement: '', reference: '',
};

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const items = useCartStore(s => s.items);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const removeItem = useCartStore(s => s.removeItem);
  const clearCart = useCartStore(s => s.clearCart);
  const deliveryMethod = useCartStore(s => s.deliveryMethod);
  const setDeliveryMethod = useCartStore(s => s.setDeliveryMethod);
  const address = useCartStore(s => s.address);
  const setAddress = useCartStore(s => s.setAddress);

  const [showAddress, setShowAddress] = useState(address.street !== '');
  const [localAddress, setLocalAddress] = useState<Address>(address.street ? address : defaultAddress);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items],
  );

  const deliveryFee = deliveryMethod === 'delivery' ? 3 : 0;
  const total = subtotal + deliveryFee;

  const handleDeliveryMethod = (method: DeliveryMethod) => {
    setDeliveryMethod(method);
    if (method === 'delivery') setShowAddress(true);
    else setShowAddress(false);
  };

  const updateAddressField = (field: keyof Address, value: string) => {
    const updated = { ...localAddress, [field]: value };
    setLocalAddress(updated);
    setAddress(updated);
  };

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <h1 className={styles.headerTitle}>Carrinho</h1>
        </div>
        <EmptyState
          icon={<IconCart size={48} />}
          title="Seu carrinho esta vazio"
          description="Adicione produtos para comecar suas compras."
          action={{
            label: 'Explorar produtos',
            onClick: () => { window.location.href = '/'; },
          }}
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>Carrinho</h1>
        <button className={styles.clearButton} onClick={clearCart} type="button">Limpar carrinho</button>
      </div>

      <div className={styles.cartItems}>
        {items.map(item => (
          <div key={item.product.id} className={styles.cartItem}>
            <ImageWithFallback src={item.product.image} alt={item.product.name} className={styles.itemImage} />
            <div className={styles.itemDetails}>
              <h3 className={styles.itemName}>{item.product.name}</h3>
              <span className={styles.itemPrice}>{formatPrice(item.product.price)}</span>
              <div className={styles.itemBottom}>
                <div className={styles.quantityControl}>
                  <button
                    className={styles.qtyButton}
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    type="button"
                    aria-label="Diminuir quantidade"
                  >
                    <IconMinus size={14} />
                  </button>
                  <span className={styles.qtyValue}>{item.quantity}</span>
                  <button
                    className={styles.qtyButton}
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    type="button"
                    aria-label="Aumentar quantidade"
                  >
                    <IconPlus size={14} />
                  </button>
                </div>
                <div className={styles.itemTotal}>
                  {formatPrice(item.product.price * item.quantity)}
                </div>
                <button
                  className={styles.removeButton}
                  onClick={() => removeItem(item.product.id)}
                  type="button"
                  aria-label="Remover item"
                >
                  <IconTrash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <span className={styles.summaryValue}>{formatPrice(subtotal)}</span>
        </div>

        <div className={styles.deliveryToggle}>
          <button
            className={`${styles.deliveryPill} ${deliveryMethod === 'retirada' ? styles.active : ''}`}
            onClick={() => handleDeliveryMethod('retirada')}
            type="button"
          >
            <IconStore size={16} />
            Retirada
          </button>
          <button
            className={`${styles.deliveryPill} ${deliveryMethod === 'delivery' ? styles.active : ''}`}
            onClick={() => handleDeliveryMethod('delivery')}
            type="button"
          >
            <IconTruck size={16} />
            Delivery
          </button>
        </div>

        <div className={styles.deliveryInfo}>
          {deliveryMethod === 'delivery'
            ? <span>Taxa de entrega: {formatPrice(deliveryFee)}</span>
            : <span>Retirada gratuita</span>}
        </div>

        {showAddress && deliveryMethod === 'delivery' && (
          <div className={styles.addressForm}>
            <input
              className={styles.addressInput}
              placeholder="Rua"
              value={localAddress.street}
              onChange={e => updateAddressField('street', e.target.value)}
            />
            <div className={styles.addressRow}>
              <input
                className={styles.addressInput}
                placeholder="Numero"
                value={localAddress.number}
                onChange={e => updateAddressField('number', e.target.value)}
              />
              <input
                className={styles.addressInput}
                placeholder="Bairro"
                value={localAddress.neighborhood}
                onChange={e => updateAddressField('neighborhood', e.target.value)}
              />
            </div>
            <input
              className={styles.addressInput}
              placeholder="Cidade"
              value={localAddress.city}
              onChange={e => updateAddressField('city', e.target.value)}
            />
            <input
              className={styles.addressInput}
              placeholder="Complemento"
              value={localAddress.complement}
              onChange={e => updateAddressField('complement', e.target.value)}
            />
            <input
              className={styles.addressInput}
              placeholder="Ponto de referencia"
              value={localAddress.reference}
              onChange={e => updateAddressField('reference', e.target.value)}
            />
          </div>
        )}

        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalValue}>{formatPrice(total)}</span>
        </div>

        <button className={styles.checkoutButton} type="button" onClick={() => navigate('/checkout')}>FINALIZAR COMPRA</button>

        <Link to="/" className={styles.continueLink}>Continuar comprando</Link>
      </div>
    </div>
  );
};

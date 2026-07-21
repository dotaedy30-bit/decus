import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Address } from '../types';
import { useCartStore } from '../context/cartStore';
import { useOrderStore } from '../context/orderStore';
import { useAuthStore } from '../context/authStore';
import { useUIStore } from '../context/uiStore';
import { formatPrice, generateOrderNumber } from '../utils/format';
import DeliveryForm from '../features/checkout/DeliveryForm';
import PaymentMethod from '../features/checkout/PaymentMethod';
import CartItemRow from '../features/cart/CartItemRow';
import { IconChevronLeft, IconChevronRight, IconCheck } from '../components/Icons';
import styles from './Checkout.module.css';

const steps = ['Identificacao', 'Entrega/Retirada', 'Pagamento', 'Revisao'];

function validateAddress(address: Address): Partial<Record<keyof Address, string>> {
  const errors: Partial<Record<keyof Address, string>> = {};
  if (!address.street.trim()) errors.street = 'Rua obrigatoria';
  if (!address.number.trim()) errors.number = 'Numero obrigatorio';
  if (!address.neighborhood.trim()) errors.neighborhood = 'Bairro obrigatorio';
  if (!address.city.trim()) errors.city = 'Cidade obrigatoria';
  return errors;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, deliveryMethod, setDeliveryMethod, address, setAddress, clearCart, getSubtotal, getDeliveryFee, getTotal } = useCartStore();
  const addOrder = useOrderStore(s => s.addOrder);
  const user = useAuthStore(s => s.user);
  const addToast = useUIStore(s => s.addToast);

  const [currentStep, setCurrentStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [addressErrors, setAddressErrors] = useState<Partial<Record<keyof Address, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    number: string;
    total: number;
    subtotal: number;
    deliveryFee: number;
    deliveryMethod: string;
    paymentMethod: string;
    address?: Address;
    items: typeof items;
    date: string;
  } | null>(null);

  const subtotal = useMemo(() => getSubtotal(), [getSubtotal]);
  const deliveryFee = useMemo(() => getDeliveryFee(), [getDeliveryFee]);
  const total = useMemo(() => getTotal(), [getTotal]);

  const handleNext = useCallback(() => {
    if (currentStep === 0 && !user) {
      navigate('/entrar');
      return;
    }
    if (currentStep === 1 && deliveryMethod === 'delivery') {
      const errors = validateAddress(address);
      setAddressErrors(errors);
      if (Object.keys(errors).length > 0) return;
    }
    if (currentStep === 2 && !paymentMethod) {
      return;
    }
    setCurrentStep(prev => Math.min(prev + 1, steps.length));
  }, [currentStep, user, deliveryMethod, address, paymentMethod, navigate]);

  const handleBack = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const handleConfirm = useCallback(() => {
    const orderNumber = generateOrderNumber();
    const order = {
      id: `order_${Date.now()}`,
      number: orderNumber,
      date: new Date().toISOString(),
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      deliveryMethod,
      paymentMethod: paymentMethod || '',
      status: 'confirmed' as const,
      address: deliveryMethod === 'delivery' ? { ...address } : undefined,
    };
    addOrder(order);
    clearCart();
    setConfirmedOrder({
      number: orderNumber,
      total,
      subtotal,
      deliveryFee,
      deliveryMethod: deliveryMethod === 'delivery' ? 'Entrega' : 'Retirada',
      paymentMethod: paymentMethod === 'pix' ? 'Pix' : 'Cartao de credito',
      address: deliveryMethod === 'delivery' ? { ...address } : undefined,
      items: [...items],
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    });
    setCurrentStep(4);
    addToast('Compra realizada com sucesso!');
  }, [items, subtotal, deliveryFee, total, deliveryMethod, paymentMethod, address, addOrder, clearCart, addToast]);

  if (confirmedOrder) {
    return (
      <div className={styles.page}>
        <div className={styles.confirmation}>
          <div className={styles.successIcon}>
            <IconCheck size={48} />
          </div>
          <h1 className={styles.confirmTitle}>Compra realizada com sucesso!</h1>
          <p className={styles.confirmSub}>Seu pedido foi registrado com sucesso.</p>

          <div className={styles.confirmDetails}>
            <div className={styles.confirmRow}>
              <span className={styles.confirmLabel}>Pedido</span>
              <span className={styles.confirmValue}>{confirmedOrder.number}</span>
            </div>
            <div className={styles.confirmRow}>
              <span className={styles.confirmLabel}>Data</span>
              <span className={styles.confirmValue}>{confirmedOrder.date}</span>
            </div>
            <div className={styles.confirmRow}>
              <span className={styles.confirmLabel}>Pagamento</span>
              <span className={styles.confirmValue}>{confirmedOrder.paymentMethod}</span>
            </div>
            <div className={styles.confirmRow}>
              <span className={styles.confirmLabel}>Entrega</span>
              <span className={styles.confirmValue}>{confirmedOrder.deliveryMethod}</span>
            </div>
          </div>

          <div className={styles.confirmProducts}>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', color: 'var(--color-text)', marginBottom: 'var(--space-sm)' }}>Produtos</h4>
            {confirmedOrder.items.map(item => (
              <div key={item.product.id} className={styles.confirmRow}>
                <span style={{ fontSize: '0.85rem' }}>{item.product.name} x{item.quantity}</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className={styles.confirmDetails}>
            <div className={styles.confirmRow}>
              <span className={styles.confirmLabel}>Subtotal</span>
              <span className={styles.confirmValue}>{formatPrice(confirmedOrder.subtotal)}</span>
            </div>
            <div className={styles.confirmRow}>
              <span className={styles.confirmLabel}>Taxa de entrega</span>
              <span className={styles.confirmValue}>{confirmedOrder.deliveryFee === 0 ? 'Gr\u00e1tis' : formatPrice(confirmedOrder.deliveryFee)}</span>
            </div>
            <div className={`${styles.confirmRow}`} style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
              <span className={styles.confirmLabel} style={{ fontWeight: 700 }}>Total</span>
              <span className={styles.confirmValue} style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          {confirmedOrder.deliveryMethod === 'Entrega' && confirmedOrder.address && (
            <div className={styles.confirmDetails}>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', color: 'var(--color-gold)', marginBottom: 'var(--space-xs)' }}>Endere\u00e7o de entrega</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                {confirmedOrder.address.street}, {confirmedOrder.address.number}
                {confirmedOrder.address.complement ? ' - ' + confirmedOrder.address.complement : ''}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                {confirmedOrder.address.neighborhood}
                {confirmedOrder.address.reference ? ' (Ref: ' + confirmedOrder.address.reference + ')' : ''}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: 'var(--space-sm)' }}>
                Previs\u00e3o de entrega: entre 15 e 40 minutos, conforme a regi\u00e3o e a disponibilidade.
              </p>
            </div>
          )}

          {confirmedOrder.deliveryMethod === 'Retirada' && (
            <div className={styles.confirmDetails}>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                Avisaremos quando o pedido estiver pronto para retirada.
              </p>
            </div>
          )}

          <div className={styles.confirmButtons}>
            <button type="button" className={styles.primaryBtn} onClick={() => navigate('/pedidos')}>
              Acompanhar pedido
            </button>
            <button type="button" className={styles.secondaryBtn} onClick={() => navigate('/')}>
              Voltar ao inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.stepsIndicator}>
        {steps.map((label, index) => (
          <div key={label} className={`${styles.stepDot} ${index <= currentStep ? styles.stepDotActive : ''} ${index < currentStep ? styles.stepDotDone : ''}`}>
            <span className={styles.stepNumber}>{index < currentStep ? <IconCheck size={14} /> : index + 1}</span>
            <span className={styles.stepLabel}>{label}</span>
          </div>
        ))}
      </div>

      <div className={styles.content}>
        {currentStep === 0 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Identificacao</h2>
            {user ? (
              <div className={styles.userInfo}>
                <div className={styles.userAvatar}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className={styles.userName}>{user.name}</p>
                  <p className={styles.userEmail}>{user.email}</p>
                </div>
              </div>
            ) : (
              <div className={styles.loginPrompt}>
                <p>Faca login para continuar</p>
                <button type="button" className={styles.primaryBtn} onClick={() => navigate('/entrar')}>
                  Entrar
                </button>
              </div>
            )}
          </div>
        )}

        {currentStep === 1 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Entrega / Retirada</h2>
            <div className={styles.deliveryToggle}>
              <button
                type="button"
                className={`${styles.toggleBtn} ${deliveryMethod === 'retirada' ? styles.toggleActive : ''}`}
                onClick={() => setDeliveryMethod('retirada')}
              >
                Retirada
              </button>
              <button
                type="button"
                className={`${styles.toggleBtn} ${deliveryMethod === 'delivery' ? styles.toggleActive : ''}`}
                onClick={() => setDeliveryMethod('delivery')}
              >
                Entrega
              </button>
            </div>
            {deliveryMethod === 'delivery' && (
              <DeliveryForm
                address={address}
                onChange={setAddress}
                errors={addressErrors}
              />
            )}
            {deliveryMethod === 'retirada' && (
              <p className={styles.retiradaNote}>
                Seu pedido estara disponivel para retirada em nosso endereco.
              </p>
            )}
          </div>
        )}

        {currentStep === 2 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Pagamento</h2>
            <PaymentMethod method={paymentMethod} onSelect={setPaymentMethod} />
          </div>
        )}

        {currentStep === 3 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Revisao do pedido</h2>
            <div className={styles.reviewItems}>
              {items.map(item => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </div>
            <div className={styles.reviewTotals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Taxa de entrega</span>
                <span>{deliveryFee === 0 ? 'Gratis' : formatPrice(deliveryFee)}</span>
              </div>
              <div className={`${styles.totalRow} ${styles.totalFinal}`}>
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <div className={styles.reviewInfo}>
              <div className={styles.reviewBlock}>
                <h4>Metodo de entrega</h4>
                <p>{deliveryMethod === 'delivery' ? 'Entrega' : 'Retirada'}</p>
              </div>
              {deliveryMethod === 'delivery' && (
                <div className={styles.reviewBlock}>
                  <h4>Endereco de entrega</h4>
                  <p>{address.street}, {address.number}</p>
                  <p>{address.neighborhood} - {address.city}</p>
                  {address.complement && <p>{address.complement}</p>}
                  {address.reference && <p>Ref: {address.reference}</p>}
                </div>
              )}
              <div className={styles.reviewBlock}>
                <h4>Pagamento</h4>
                <p>{paymentMethod === 'pix' ? 'Pix' : 'Cartao de credito'}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.navigation}>
        {currentStep > 0 && currentStep < 4 && (
          <button type="button" className={styles.navBtn} onClick={handleBack}>
            <IconChevronLeft size={20} /> Voltar
          </button>
        )}
        <div className={styles.navSpacer} />
        {currentStep < 3 && (
          <button type="button" className={styles.navBtn} onClick={handleNext}>
            Avancar <IconChevronRight size={20} />
          </button>
        )}
        {currentStep === 3 && (
          <button type="button" className={`${styles.navBtn} ${styles.confirmBtn}`} onClick={handleConfirm}>
            Confirmar pedido
          </button>
        )}
      </div>
    </div>
  );
}

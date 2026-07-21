import { useState, useCallback } from 'react';
import type { PaymentCard } from '../../types';
import { formatPrice } from '../../utils/format';
import { useCartStore } from '../../context/cartStore';
import { IconCheck } from '../../components/Icons';
import styles from './PaymentMethod.module.css';

interface PaymentMethodProps {
  method: string | null;
  onSelect: (method: string) => void;
}

const PIX_KEY = '00.000.000/0001-91';

function detectBrand(number: string): string {
  const cleaned = number.replace(/\D/g, '');
  if (/^4/.test(cleaned)) return 'Visa';
  if (/^5[1-5]/.test(cleaned)) return 'Mastercard';
  if (/^3[47]/.test(cleaned)) return 'Amex';
  if (/^6(?:011|5)/.test(cleaned)) return 'Discover';
  if (/^3(?:0[0-5]|[68])/.test(cleaned)) return 'Diners';
  if (/^(?:2131|1800|35)/.test(cleaned)) return 'JCB';
  if (/^3[47]/.test(cleaned)) return 'Amex';
  return '';
}

export default function PaymentMethod({ method, onSelect }: PaymentMethodProps) {
  const [card, setCard] = useState<PaymentCard>({ name: '', number: '', expiry: '', cvv: '', brand: '' });
  const [cardErrors, setCardErrors] = useState<Partial<Record<keyof PaymentCard, string>>>({});
  const [copied, setCopied] = useState(false);
  const total = useCartStore(s => s.getTotal());

  const handleCardChange = (key: keyof PaymentCard, value: string) => {
    let formatted = value;
    if (key === 'number') {
      formatted = value.replace(/\D/g, '').slice(0, 16);
      formatted = formatted.replace(/(\d{4})(?=\d)/g, '$1 ');
      setCard(prev => ({ ...prev, number: formatted, brand: detectBrand(value) }));
      return;
    }
    if (key === 'expiry') {
      formatted = value.replace(/\D/g, '').slice(0, 4);
      if (formatted.length > 2) {
        formatted = formatted.slice(0, 2) + '/' + formatted.slice(2);
      }
    }
    if (key === 'cvv') {
      formatted = value.replace(/\D/g, '').slice(0, 3);
    }
    setCard(prev => ({ ...prev, [key]: formatted }));
  };

  const validateCard = useCallback((): boolean => {
    const errors: Partial<Record<keyof PaymentCard, string>> = {};
    if (!card.name.trim()) errors.name = 'Nome obrigatorio';
    const numClean = card.number.replace(/\s/g, '');
    if (numClean.length < 13) errors.number = 'Numero invalido';
    if (!card.expiry.match(/^\d{2}\/\d{2}$/)) errors.expiry = 'Data invalida (MM/AA)';
    if (card.cvv.length < 3) errors.cvv = 'CVV invalido';
    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  }, [card]);

  const handleCardSubmit = () => {
    if (validateCard()) {
      onSelect('card');
    }
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = PIX_KEY;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.options}>
        <button
          type="button"
          className={`${styles.option} ${method === 'pix' ? styles.optionActive : ''}`}
          onClick={() => onSelect('pix')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={styles.optionIcon}>
            <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Pix</span>
          {method === 'pix' && <IconCheck size={18} className={styles.check} />}
        </button>
        <button
          type="button"
          className={`${styles.option} ${method === 'card' ? styles.optionActive : ''}`}
          onClick={() => onSelect('card')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={styles.optionIcon}>
            <rect x="1" y="4" width="22" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <line x1="1" y1="10" x2="23" y2="10" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Cartao</span>
          {method === 'card' && <IconCheck size={18} className={styles.check} />}
        </button>
      </div>

      {method === 'pix' && (
        <div className={styles.pixBox}>
          <p className={styles.pixTitle}>Pagamento via Pix</p>
          <div className={styles.pixKey}>
            <span className={styles.pixLabel}>Chave (CNPJ):</span>
            <span className={styles.pixValue}>{PIX_KEY}</span>
          </div>
          <div className={styles.pixAmount}>
            <span className={styles.pixLabel}>Valor:</span>
            <span className={styles.pixTotal}>{formatPrice(total)}</span>
          </div>
          <button type="button" className={styles.copyBtn} onClick={handleCopyPix}>
            {copied ? 'Copiado!' : 'Copiar chave'}
          </button>
          <p className={styles.demoNotice}>
            Ambiente de demonstracao. Nenhum pagamento real sera realizado.
          </p>
        </div>
      )}

      {method === 'card' && (
        <div className={styles.cardForm}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="card-name">Nome no cartao</label>
            <input
              id="card-name"
              type="text"
              className={`${styles.input} ${cardErrors.name ? styles.inputError : ''}`}
              value={card.name}
              onChange={e => handleCardChange('name', e.target.value)}
              placeholder="Nome como esta no cartao"
            />
            {cardErrors.name && <span className={styles.error}>{cardErrors.name}</span>}
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="card-number">Numero do cartao</label>
            <input
              id="card-number"
              type="text"
              inputMode="numeric"
              className={`${styles.input} ${cardErrors.number ? styles.inputError : ''}`}
              value={card.number}
              onChange={e => handleCardChange('number', e.target.value)}
              placeholder="0000 0000 0000 0000"
            />
            {card.brand && <span className={styles.brand}>{card.brand}</span>}
            {cardErrors.number && <span className={styles.error}>{cardErrors.number}</span>}
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="card-expiry">Validade (MM/AA)</label>
              <input
                id="card-expiry"
                type="text"
                inputMode="numeric"
                className={`${styles.input} ${cardErrors.expiry ? styles.inputError : ''}`}
                value={card.expiry}
                onChange={e => handleCardChange('expiry', e.target.value)}
                placeholder="MM/AA"
              />
              {cardErrors.expiry && <span className={styles.error}>{cardErrors.expiry}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="card-cvv">CVV</label>
              <input
                id="card-cvv"
                type="text"
                inputMode="numeric"
                className={`${styles.input} ${cardErrors.cvv ? styles.inputError : ''}`}
                value={card.cvv}
                onChange={e => handleCardChange('cvv', e.target.value)}
                placeholder="123"
              />
              {cardErrors.cvv && <span className={styles.error}>{cardErrors.cvv}</span>}
            </div>
          </div>
          <button type="button" className={styles.cardConfirmBtn} onClick={handleCardSubmit}>
            Confirmar cartao
          </button>
        </div>
      )}
    </div>
  );
}

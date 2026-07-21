import type { Address } from '../../types';
import styles from './DeliveryForm.module.css';

interface DeliveryFormProps {
  address: Address;
  onChange: (address: Address) => void;
  errors?: Partial<Record<keyof Address, string>>;
}

const fields: { key: keyof Address; label: string; required: boolean }[] = [
  { key: 'street', label: 'Rua', required: true },
  { key: 'number', label: 'Numero', required: true },
  { key: 'neighborhood', label: 'Bairro', required: true },
  { key: 'city', label: 'Cidade', required: true },
  { key: 'complement', label: 'Complemento', required: false },
  { key: 'reference', label: 'Ponto de referencia', required: false },
];

export default function DeliveryForm({ address, onChange, errors = {} }: DeliveryFormProps) {
  const handleChange = (key: keyof Address, value: string) => {
    onChange({ ...address, [key]: value });
  };

  return (
    <div className={styles.form}>
      {fields.map(field => (
        <div key={field.key} className={styles.field}>
          <label className={styles.label} htmlFor={`delivery-${field.key}`}>
            {field.label}
            {field.required && <span className={styles.required}>*</span>}
          </label>
          <input
            id={`delivery-${field.key}`}
            type="text"
            className={`${styles.input} ${errors[field.key] ? styles.inputError : ''}`}
            value={address[field.key]}
            onChange={e => handleChange(field.key, e.target.value)}
            placeholder={field.label}
          />
          {errors[field.key] && (
            <span className={styles.error}>{errors[field.key]}</span>
          )}
        </div>
      ))}
    </div>
  );
}

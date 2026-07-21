import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { useUIStore } from '../context/uiStore';
import styles from './Register.module.css';

export default function Register() {
  const navigate = useNavigate();
  const register = useAuthStore(s => s.register);
  const addToast = useUIStore(s => s.addToast);

  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = useCallback((): boolean => {
    const errs: Partial<Record<keyof typeof form, string>> = {};
    if (!form.name.trim()) errs.name = 'Nome obrigatorio';
    if (!form.email.trim()) errs.email = 'E-mail obrigatorio';
    if (!form.whatsapp.trim()) errs.whatsapp = 'WhatsApp obrigatorio';
    if (form.password.length < 6) errs.password = 'Minimo 6 caracteres';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Senhas nao conferem';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [form]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      register({
        name: form.name,
        email: form.email,
        whatsapp: form.whatsapp,
        passwordHash: form.password,
      });
      addToast('Conta criada com sucesso!');
      navigate('/', { replace: true });
    } catch {
      addToast('Erro ao criar conta', 'error');
    }
    setLoading(false);
  }, [form, validate, register, navigate, addToast]);

  return (
    <div className={styles.page}>
      <div className={styles.logo}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>

      <h1 className={styles.title}>Criar Conta</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="reg-name">Nome completo</label>
          <input
            id="reg-name"
            type="text"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            placeholder="Seu nome"
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="reg-email">E-mail</label>
          <input
            id="reg-email"
            type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            value={form.email}
            onChange={e => handleChange('email', e.target.value)}
            placeholder="seu@email.com"
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="reg-whatsapp">WhatsApp</label>
          <input
            id="reg-whatsapp"
            type="tel"
            className={`${styles.input} ${errors.whatsapp ? styles.inputError : ''}`}
            value={form.whatsapp}
            onChange={e => handleChange('whatsapp', e.target.value)}
            placeholder="(11) 99999-8888"
          />
          {errors.whatsapp && <span className={styles.error}>{errors.whatsapp}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="reg-password">Senha</label>
          <input
            id="reg-password"
            type="password"
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            value={form.password}
            onChange={e => handleChange('password', e.target.value)}
            placeholder="Minimo 6 caracteres"
            autoComplete="new-password"
          />
          {errors.password && <span className={styles.error}>{errors.password}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="reg-confirm">Confirmar senha</label>
          <input
            id="reg-confirm"
            type="password"
            className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
            value={form.confirmPassword}
            onChange={e => handleChange('confirmPassword', e.target.value)}
            placeholder="Repita a senha"
            autoComplete="new-password"
          />
          {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword}</span>}
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'Criando...' : 'Criar conta'}
        </button>
      </form>

      <Link to="/entrar" className={styles.loginLink}>
        Ja tenho conta
      </Link>
    </div>
  );
}

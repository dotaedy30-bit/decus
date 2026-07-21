import { useState, useCallback } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { useUIStore } from '../context/uiStore';
import styles from './Login.module.css';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore(s => s.login);
  const addToast = useUIStore(s => s.addToast);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = (location.state as { from?: string })?.from || '/';

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError('Preencha todos os campos');
      setLoading(false);
      return;
    }

    const success = login(email, password);
    if (success) {
      addToast('Login realizado com sucesso!');
      navigate(from, { replace: true });
    } else {
      setError('E-mail ou senha incorretos');
    }
    setLoading(false);
  }, [email, password, login, navigate, from, addToast]);

  const handleForgotPassword = useCallback(() => {
    addToast('Funcionalidade em desenvolvimento. Tente: demo@decus.com / 123456', 'info');
  }, [addToast]);

  return (
    <div className={styles.page}>
      <div className={styles.logo}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>

      <h1 className={styles.title}>Entrar</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <div className={styles.errorBox}>{error}</div>}

        <div className={styles.field}>
          <label className={styles.label} htmlFor="login-email">E-mail</label>
          <input
            id="login-email"
            type="email"
            className={styles.input}
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="seu@email.com"
            autoComplete="email"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="login-password">Senha</label>
          <input
            id="login-password"
            type="password"
            className={styles.input}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Sua senha"
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <div className={styles.links}>
        <button type="button" className={styles.forgotBtn} onClick={handleForgotPassword}>
          Esqueci minha senha
        </button>
        <Link to="/registrar" className={styles.registerLink}>
          Criar conta
        </Link>
      </div>

      <p className={styles.demoHint}>
        Demonstracao: demo@decus.com / 123456
      </p>
    </div>
  );
}

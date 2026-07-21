import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconMenu, IconSearch, IconCart } from './Icons';
import { useUIStore } from '../context/uiStore';
import { useCartStore } from '../context/cartStore';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const toggleSidebar = useUIStore(s => s.toggleSidebar);
  const totalItems = useCartStore(s => s.getTotalItems());

  const badgeCount = totalItems > 99 ? '99+' : totalItems > 0 ? String(totalItems) : null;

  const handleSearchClick = () => {
    const el = document.querySelector<HTMLInputElement>('[data-search-input]');
    if (el) {
      el.focus();
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <header className={styles.header}>
      <button
        className={styles.iconButton}
        onClick={toggleSidebar}
        aria-label="Abrir menu"
        type="button"
      >
        <IconMenu size={22} />
      </button>

      <div className={styles.brand}>
        <img
          src="/images/%C3%ADncone%20PWA/apple-touch-icon-180.jpeg"
          alt="Decus"
          className={styles.brandIcon}
          width={32}
          height={32}
        />
        <span className={styles.brandName}>Decus</span>
      </div>

      <div className={styles.right}>
        <button
          className={styles.iconButton}
          onClick={handleSearchClick}
          aria-label="Buscar"
          type="button"
        >
          <IconSearch size={22} />
        </button>
        <button
          className={styles.iconButton}
          onClick={() => navigate('/carrinho')}
          aria-label="Carrinho"
          type="button"
        >
          <IconCart size={22} />
          {badgeCount && (
            <span className={styles.badge}>{badgeCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

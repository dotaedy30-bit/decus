import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IconHome, IconGrid, IconCart, IconHeart, IconProfile } from './Icons';
import { useCartStore } from '../context/cartStore';
import styles from './BottomNav.module.css';

interface NavTab {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const tabs: NavTab[] = [
  { label: 'Inicio', href: '/', icon: <IconHome size={22} /> },
  { label: 'Categorias', href: '/categorias', icon: <IconGrid size={22} /> },
  { label: 'Carrinho', href: '/carrinho', icon: <IconCart size={26} /> },
  { label: 'Favoritos', href: '/favoritos', icon: <IconHeart size={22} /> },
  { label: 'Perfil', href: '/perfil', icon: <IconProfile size={22} /> },
];

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const totalItems = useCartStore(s => s.getTotalItems());

  const badgeCount = totalItems > 99 ? '99+' : totalItems > 0 ? String(totalItems) : null;

  const isActive = (href: string) => {
    const path = location.pathname;
    if (href === '/') return path === '/';
    if (href === '/carrinho') return path === '/carrinho' || path === '/checkout';
    return path.startsWith(href);
  };

  return (
    <nav className={styles.nav}>
      {tabs.map(tab => {
        const active = isActive(tab.href);
        const isCart = tab.href === '/carrinho';
        return (
          <button
            key={tab.href}
            className={`${styles.tab} ${active ? styles.tabActive : ''}`}
            onClick={() => navigate(tab.href)}
            type="button"
            aria-label={tab.label}
          >
            <span className={styles.icon}>
              {tab.icon}
              {isCart && badgeCount && (
                <span className={styles.badge}>{badgeCount}</span>
              )}
            </span>
            <span className={styles.label}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

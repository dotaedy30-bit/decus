import { useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  IconX,
  IconHome,
  IconStar,
  IconHeart,
  IconProfile,
  IconPackage,
  IconHeadset,
} from './Icons';
import { useUIStore } from '../context/uiStore';
import { useAuthStore } from '../context/authStore';
import { useInstallApp } from '../hooks/useInstallApp';
import styles from './Sidebar.module.css';

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

const mainItems: NavItem[] = [
  { label: 'Inicio', href: '/', icon: <IconHome size={20} /> },
  { label: 'Tudo por R$ 12', href: '/categorias/tudo-por-12', icon: <IconStar size={20} /> },
  { label: 'Maquiagens', href: '/categorias/maquiagem', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="7" y="2" width="10" height="6" rx="2"/><path d="M7 8v10a2 2 0 002 2h6a2 2 0 002-2V8"/><circle cx="12" cy="14" r="2"/></svg> },
  { label: 'Pele', href: '/categorias/pele', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"/><circle cx="12" cy="8" r="2"/></svg> },
  { label: 'Cabelo', href: '/categorias/cabelo', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2v4M8 4l2 4M16 4l-2 4M6 10h12a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2a2 2 0 012-2z"/><line x1="8" y1="18" x2="16" y2="18"/></svg> },
  { label: 'Cosmeticos', href: '/categorias/cosmeticos', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="3" width="8" height="15" rx="3"/><rect x="10" y="1" width="4" height="3" rx="1"/></svg> },
  { label: 'Esmaltes', href: '/categorias/esmaltes', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M7 21h10"/><path d="M12 21V9"/><path d="M8 9h8l-2-6h-4L8 9z"/></svg> },
  { label: 'Joias', href: '/categorias/joias', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><polygon points="12,12 8,22 16,22"/></svg> },
  { label: 'Bijuterias', href: '/categorias/bijuterias', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> },
  { label: 'Acessorios', href: '/categorias/acessorios', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="8" width="18" height="12" rx="3"/><path d="M3 10h18"/><circle cx="12" cy="14" r="1.5"/></svg> },
  { label: 'Novidades', href: '/categorias/novidades', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9"/></svg> },
  { label: 'Promocoes', href: '/categorias/promocoes', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="currentColor">%</text></svg> },
];

const accountItems: NavItem[] = [
  { label: 'Favoritos', href: '/favoritos', icon: <IconHeart size={20} /> },
  { label: 'Minha conta', href: '/perfil', icon: <IconProfile size={20} /> },
  { label: 'Meus pedidos', href: '/pedidos', icon: <IconPackage size={20} /> },
  { label: 'Atendimento', href: '/atendimento', icon: <IconHeadset size={20} /> },
];

function getFirstName(name: string): string {
  return name ? name.split(' ')[0] : '';
}

function getInitials(name: string): string {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || '';
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const Sidebar: React.FC = () => {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const { profile, profilePhoto } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const { isInstallable, isStandalone, handleInstall, howToInstall } = useInstallApp();

  const close = useCallback(() => setSidebarOpen(false), [setSidebarOpen]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [sidebarOpen, close]);

  const handleNav = (href: string) => {
    navigate(href);
    close();
  };

  const isActive = (href: string) => location.pathname === href;

  const firstName = profile?.name ? getFirstName(profile.name) : null;
  const initials = profile?.name ? getInitials(profile.name) : '';

  return (
    <>
      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.overlayVisible : ''}`}
        onClick={close}
        aria-hidden="true"
      />
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarInner}>
          <div className={styles.brandArea}>
            <div className={styles.brandHeader}>
              <img
                src="/images/%C3%ADncone%20PWA/apple-touch-icon-180.jpeg"
                alt="Decus"
                className={styles.brandIcon}
                width={36}
                height={36}
              />
              <div className={styles.brandText}>
                <span className={styles.brandName}>Decus</span>
                <span className={styles.brandSlogan}>Complete o brilho que &eacute; seu</span>
              </div>
              <button
                className={styles.closeButton}
                onClick={close}
                aria-label="Fechar menu"
                type="button"
              >
                <IconX size={20} />
              </button>
            </div>
          </div>

          <div className={styles.profileArea} onClick={() => { close(); navigate('/perfil'); }}>
            <div className={styles.avatar}>
              {profilePhoto ? (
                <img src={profilePhoto} alt="Foto de perfil" className={styles.avatarImage} />
              ) : initials ? (
                <span className={styles.avatarInitials}>{initials}</span>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
                </svg>
              )}
            </div>
            <div className={styles.profileInfo}>
              <span className={styles.profileGreeting}>
                Ol&aacute;, {firstName || 'cliente'}!
              </span>
              <span className={styles.profileSub}>
                {profile?.name ? 'Cliente Decus' : 'Entre ou complete seu perfil'}
              </span>
            </div>
          </div>

          <div className={styles.nav}>
            <ul className={styles.list}>
              {mainItems.map(item => (
                <li key={item.href}>
                  <button
                    className={`${styles.navItem} ${isActive(item.href) ? styles.navItemActive : ''}`}
                    onClick={() => handleNav(item.href)}
                    type="button"
                  >
                    {item.icon && <span className={styles.navIcon}>{item.icon}</span>}
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.divider} />

            <ul className={styles.list}>
              {accountItems.map(item => (
                <li key={item.href}>
                  <button
                    className={`${styles.navItem} ${isActive(item.href) ? styles.navItemActive : ''}`}
                    onClick={() => handleNav(item.href)}
                    type="button"
                  >
                    {item.icon && <span className={styles.navIcon}>{item.icon}</span>}
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.divider} />

            <div className={styles.installSection}>
              {isStandalone ? (
                <div className={styles.installedBadge}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Aplicativo instalado
                </div>
              ) : isInstallable ? (
                <button type="button" className={styles.installBtn} onClick={handleInstall}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Instalar aplicativo Decus
                </button>
              ) : (
                <button type="button" className={styles.howToInstallBtn} onClick={howToInstall}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  Como instalar
                </button>
              )}
            </div>
          </div>

          <div className={styles.footer}>
            <p className={styles.footerText}>Tecnologia e desenvolvimento: VayPed</p>
            <p className={styles.footerSub}>Edy Marques Freelancer</p>
          </div>
        </div>
      </aside>
    </>
  );
};

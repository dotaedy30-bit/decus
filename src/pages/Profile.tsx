import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import type { CustomerProfile, Address } from '../types';
import { useAuthStore } from '../context/authStore';
import { useUIStore } from '../context/uiStore';
import { storage } from '../services/storage';
import { idb } from '../services/idb';
import PhotoUpload from '../features/profile/PhotoUpload';
import { useInstallApp } from '../hooks/useInstallApp';
import { IconPackage, IconHeart, IconMapPin, IconCreditCard, IconHeadset, IconSettings, IconLogout, IconTrash, IconChevronRight } from '../components/Icons';
import styles from './Profile.module.css';

const defaultAddress: Address = { street: '', number: '', neighborhood: '', city: '', complement: '', reference: '' };

function getStoredProfile(): CustomerProfile {
  return storage.get<CustomerProfile>('profile') ?? {
    name: '', email: '', phone: '', whatsapp: '', address: { ...defaultAddress }
  };
}

export default function Profile() {
  const navigate = useNavigate();
  const { user, profilePhoto, isAuthenticated, logout, saveProfile, setProfilePhoto, clearProfileData } = useAuthStore();
  const addToast = useUIStore(s => s.addToast);
  const { isInstallable, isStandalone, handleInstall, howToInstall } = useInstallApp();

  const [profile, setProfile] = useState<CustomerProfile>(getStoredProfile);
  const [addressExpanded, setAddressExpanded] = useState(false);
  const [saved, setSaved] = useState(false);

  const handlePhotoChange = useCallback((base64: string | null) => {
    setProfilePhoto(base64);
  }, [setProfilePhoto]);

  const handleProfileChange = useCallback((key: keyof CustomerProfile, value: string) => {
    setProfile(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  }, []);

  const handleAddressChange = useCallback((key: keyof Address, value: string) => {
    setProfile(prev => ({ ...prev, address: { ...prev.address, [key]: value } }));
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    saveProfile(profile);
    setSaved(true);
    addToast('Parabens! Agora voce faz parte da Decus.');
  }, [profile, saveProfile, addToast]);

  const handleLogout = useCallback(() => {
    logout();
    addToast('Voce saiu da sua conta');
    navigate('/');
  }, [logout, addToast, navigate]);

  const handleClearData = useCallback(async () => {
    await idb.clearPhotos();
    storage.clear();
    clearProfileData();
    addToast('Dados de demonstracao removidos');
    navigate('/');
  }, [addToast, clearProfileData, navigate]);

  if (!isAuthenticated || !user) {
    return (
      <div className={styles.page}>
        <div className={styles.notAuth}>
          <div className={styles.logoIcon}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className={styles.notAuthTitle}>Bem-vinda a Decus</h1>
          <p className={styles.notAuthText}>Entre ou crie sua conta para aproveitar todos os beneficios.</p>
          <div className={styles.notAuthFields}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="guest-name">Nome completo</label>
              <input id="guest-name" type="text" className={styles.input} placeholder="Seu nome" />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="guest-email">E-mail</label>
              <input id="guest-email" type="email" className={styles.input} placeholder="seu@email.com" />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="guest-whatsapp">WhatsApp</label>
              <input id="guest-whatsapp" type="tel" className={styles.input} placeholder="(11) 99999-8888" />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="guest-password">Senha</label>
              <input id="guest-password" type="password" className={styles.input} placeholder="Sua senha" />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="guest-confirm">Confirmar senha</label>
              <input id="guest-confirm" type="password" className={styles.input} placeholder="Repita a senha" />
            </div>
          </div>
          <button type="button" className={styles.primaryBtn} onClick={() => navigate('/entrar')}>
            Entrar
          </button>
          <button type="button" className={styles.secondaryBtn} onClick={() => navigate('/registrar')}>
            Criar conta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <PhotoUpload photoUrl={profilePhoto} onPhotoChange={handlePhotoChange} />
        <h2 className={styles.greeting}>Ola, {user.name}! Seja bem-vindo(a) a Decus.</h2>
        <p className={styles.userEmail}>{user.email}</p>
        {user.whatsapp && <p className={styles.userWhatsapp}>{user.whatsapp}</p>}
        <span className={styles.badge}>Cliente Decus</span>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Dados pessoais</h3>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-name">Nome completo</label>
          <input
            id="profile-name"
            type="text"
            className={styles.input}
            value={profile.name}
            onChange={e => handleProfileChange('name', e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-email">E-mail</label>
          <input
            id="profile-email"
            type="email"
            className={styles.input}
            value={profile.email}
            onChange={e => handleProfileChange('email', e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-phone">Telefone</label>
          <input
            id="profile-phone"
            type="tel"
            className={styles.input}
            value={profile.phone}
            onChange={e => handleProfileChange('phone', e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-whatsapp">WhatsApp</label>
          <input
            id="profile-whatsapp"
            type="tel"
            className={styles.input}
            value={profile.whatsapp}
            onChange={e => handleProfileChange('whatsapp', e.target.value)}
          />
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Endereco</h3>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-street">Rua</label>
          <input
            id="profile-street"
            type="text"
            className={styles.input}
            value={profile.address.street}
            onChange={e => handleAddressChange('street', e.target.value)}
          />
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="profile-number">Numero</label>
            <input
              id="profile-number"
              type="text"
              className={styles.input}
              value={profile.address.number}
              onChange={e => handleAddressChange('number', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="profile-neighborhood">Bairro</label>
            <input
              id="profile-neighborhood"
              type="text"
              className={styles.input}
              value={profile.address.neighborhood}
              onChange={e => handleAddressChange('neighborhood', e.target.value)}
            />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-city">Cidade</label>
          <input
            id="profile-city"
            type="text"
            className={styles.input}
            value={profile.address.city}
            onChange={e => handleAddressChange('city', e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-complement">Complemento</label>
          <input
            id="profile-complement"
            type="text"
            className={styles.input}
            value={profile.address.complement}
            onChange={e => handleAddressChange('complement', e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="profile-reference">Ponto de referencia</label>
          <input
            id="profile-reference"
            type="text"
            className={styles.input}
            value={profile.address.reference}
            onChange={e => handleAddressChange('reference', e.target.value)}
          />
        </div>
      </div>

      <button type="button" className={styles.saveBtn} onClick={handleSave}>
        {saved ? 'Salvo!' : 'Salvar'}
      </button>

      {isStandalone ? (
        <div className={styles.installSection}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span style={{ color: 'var(--color-success)', fontSize: '0.85rem', fontWeight: 500 }}>Aplicativo instalado</span>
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

      <div className={styles.menu}>
        <Link to="/pedidos" className={styles.menuItem}>
          <IconPackage size={22} />
          <span>Meus pedidos</span>
          <IconChevronRight size={18} className={styles.menuArrow} />
        </Link>
        <Link to="/favoritos" className={styles.menuItem}>
          <IconHeart size={22} />
          <span>Favoritos</span>
          <IconChevronRight size={18} className={styles.menuArrow} />
        </Link>
        <button type="button" className={styles.menuItem} onClick={() => setAddressExpanded(!addressExpanded)}>
          <IconMapPin size={22} />
          <span>Enderecos</span>
          <IconChevronRight size={18} className={`${styles.menuArrow} ${addressExpanded ? styles.menuArrowOpen : ''}`} />
        </button>
        {addressExpanded && (
          <div className={styles.addressExpand}>
            <p>{profile.address.street || 'Rua nao cadastrada'}</p>
          </div>
        )}
        <button type="button" className={styles.menuItem} onClick={() => addToast('Funcionalidade em desenvolvimento', 'info')}>
          <IconCreditCard size={22} />
          <span>Formas de pagamento</span>
          <IconChevronRight size={18} className={styles.menuArrow} />
        </button>
        <button type="button" className={styles.menuItem} onClick={() => addToast('Funcionalidade em desenvolvimento', 'info')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          <span>Cupons</span>
          <IconChevronRight size={18} className={styles.menuArrow} />
        </button>
        <a href="mailto:suporte@decus.com" className={styles.menuItem}>
          <IconHeadset size={22} />
          <span>Atendimento</span>
          <IconChevronRight size={18} className={styles.menuArrow} />
        </a>
        <button type="button" className={styles.menuItem} onClick={() => addToast('Funcionalidade em desenvolvimento', 'info')}>
          <IconSettings size={22} />
          <span>Configuracoes</span>
          <IconChevronRight size={18} className={styles.menuArrow} />
        </button>
        <button type="button" className={`${styles.menuItem} ${styles.menuDanger}`} onClick={handleLogout}>
          <IconLogout size={22} />
          <span>Sair</span>
        </button>
        <button type="button" className={`${styles.menuItem} ${styles.menuDanger}`} onClick={handleClearData}>
          <IconTrash size={22} />
          <span>Excluir dados da demonstracao</span>
        </button>
      </div>
    </div>
  );
}

import { useCallback, useSyncExternalStore } from 'react';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type InstallOutcome = 'accepted' | 'dismissed' | null;

interface InstallState {
  deferredPrompt: InstallPromptEvent | null;
  isStandalone: boolean;
  outcome: InstallOutcome;
}

const standaloneQuery = '(display-mode: standalone)';
const listeners = new Set<() => void>();

function detectStandalone() {
  return window.matchMedia(standaloneQuery).matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

let state: InstallState = {
  deferredPrompt: null,
  isStandalone: typeof window !== 'undefined' ? detectStandalone() : false,
  outcome: null,
};

function publish(next: Partial<InstallState>) {
  state = { ...state, ...next };
  listeners.forEach(listener => listener());
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    publish({ deferredPrompt: event as InstallPromptEvent, outcome: null });
  });

  window.addEventListener('appinstalled', () => {
    publish({ deferredPrompt: null, isStandalone: true, outcome: 'accepted' });
  });

  window.matchMedia(standaloneQuery).addEventListener('change', () => {
    publish({ isStandalone: detectStandalone() });
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

export function useInstallApp() {
  const installState = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const handleInstall = useCallback(async () => {
    const prompt = state.deferredPrompt;
    if (!prompt) return null;
    await prompt.prompt();
    const { outcome } = await prompt.userChoice;
    publish({ deferredPrompt: null, outcome });
    return outcome;
  }, []);

  const howToInstall = useCallback(() => {
    alert('Para instalar o aplicativo Decus:\n\n' +
      'No Chrome para computador:\n' +
      'Abra o menu do navegador e escolha "Instalar Decus" ou "Instalar aplicativo".\n\n' +
      'No Android:\n' +
      'Abra o menu do Chrome e escolha "Instalar aplicativo" ou "Adicionar à tela inicial".');
  }, []);

  return {
    isInstallable: !!installState.deferredPrompt && !installState.isStandalone,
    isStandalone: installState.isStandalone,
    installOutcome: installState.outcome,
    handleInstall,
    howToInstall,
  };
}

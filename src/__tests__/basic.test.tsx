import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';
import { SplashScreen } from '../components/SplashScreen';
import { ProductDetail } from '../pages/ProductDetail';
import App from '../App';

// Mock sessionStorage
const mockSessionStorage: Record<string, string> = {};
beforeEach(() => {
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => mockSessionStorage[key] ?? null,
    setItem: (key: string, value: string) => { mockSessionStorage[key] = value; },
    removeItem: (key: string) => { delete mockSessionStorage[key]; },
    clear: () => { Object.keys(mockSessionStorage).forEach(k => delete mockSessionStorage[k]); }
  });
  Object.keys(mockSessionStorage).forEach(k => delete mockSessionStorage[k]);
});

describe('SplashScreen', () => {
  it('renders through the 4.5s content period and finishes at 5 seconds', async () => {
    vi.useFakeTimers();
    const onFinish = vi.fn();
    render(<SplashScreen onFinish={onFinish} />);
    
    expect(screen.getByText('Decus')).toBeDefined();
    expect(screen.getByText(/Carregando os melhores produtos/)).toBeDefined();
    
    act(() => { vi.advanceTimersByTime(4499); });
    expect(onFinish).not.toHaveBeenCalled();

    act(() => { vi.advanceTimersByTime(501); });
    
    expect(onFinish).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe('ProductDetail', () => {
  it('opens a directly loaded product at the top with its image first', () => {
    const scrollTo = vi.fn();
    vi.stubGlobal('scrollTo', scrollTo);

    render(
      <MemoryRouter initialEntries={['/produto/bolsa-green-decus']}>
        <Routes>
          <Route path="/produto/:slug" element={<ProductDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
    expect(screen.getByRole('img', { name: 'Bolsa Green Decus' })).toBeDefined();
    expect(screen.queryByLabelText('Carrinho')).toBeNull();
  });

  it('shows the splash on a full product-route load, then reveals the product at the top', () => {
    vi.useFakeTimers();
    const scrollTo = vi.fn();
    vi.stubGlobal('scrollTo', scrollTo);
    window.history.replaceState({}, '', '/produto/bolsa-green-decus');

    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    expect(screen.getByText('Carregando os melhores produtos de beleza para você')).toBeDefined();
    expect(screen.queryByRole('img', { name: 'Bolsa Green Decus' })).toBeNull();

    act(() => { vi.advanceTimersByTime(5000); });

    expect(screen.getByRole('img', { name: 'Bolsa Green Decus' })).toBeDefined();
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
    vi.useRealTimers();
    window.history.replaceState({}, '', '/');
  });
});

describe('Format functions', () => {
  it('formatPrice formats BRL currency', async () => {
    const { formatPrice } = await import('../utils/format');
    const nbsp = '\u00a0';
    expect(formatPrice(12)).toBe(`R$${nbsp}12,00`);
    expect(formatPrice(3)).toBe(`R$${nbsp}3,00`);
    expect(formatPrice(27.5)).toBe(`R$${nbsp}27,50`);
  });

  it('generateOrderNumber creates 9-char string starting with #', async () => {
    const { generateOrderNumber } = await import('../utils/format');
    const number = generateOrderNumber();
    expect(number.startsWith('#')).toBe(true);
    expect(number.length).toBe(9);
  });
});

describe('Storage service', () => {
  it('stores and retrieves values', async () => {
    const { storage } = await import('../services/storage');
    storage.set('test', { hello: 'world' });
    expect(storage.get('test')).toEqual({ hello: 'world' });
    storage.remove('test');
    expect(storage.get('test')).toBeNull();
  });
});

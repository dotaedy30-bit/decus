import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { IconChevronLeft, IconClose, IconSearch } from '../components/Icons';
import { useDebounce } from '../hooks/useDebounce';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { useCartStore } from '../context/cartStore';
import { useUIStore } from '../context/uiStore';
import styles from './Search.module.css';

export const Search: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const inputRef = useRef<HTMLInputElement>(null);
  const addItem = useCartStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    const term = debouncedQuery.toLowerCase().trim();
    return products.filter(p => {
      const catName = categories.find(c => c.id === p.category)?.name ?? '';
      return (
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        catName.toLowerCase().includes(term)
      );
    });
  }, [debouncedQuery]);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    addToast(`${product.name} adicionado ao carrinho`);
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className={styles.page}>
      <div className={styles.searchHeader}>
        <button className={styles.backButton} onClick={() => navigate(-1)} type="button" aria-label="Voltar">
          <IconChevronLeft size={20} />
        </button>
        <div className={styles.searchInputWrapper}>
          <IconSearch size={16} />
          <input
            ref={inputRef}
            className={styles.searchInput}
            type="text"
            placeholder="Buscar produtos..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button className={styles.clearButton} onClick={handleClear} type="button" aria-label="Limpar busca">
              <IconClose size={16} />
            </button>
          )}
        </div>
      </div>

      {query && (
        <p className={styles.resultCount}>
          {results.length} {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'} para &ldquo;{query}&rdquo;
        </p>
      )}

      {query && results.length > 0 ? (
        <div className={styles.productGrid}>
          {results.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      ) : query && results.length === 0 ? (
        <EmptyState
          icon={<IconSearch size={48} />}
          title="Nenhum produto encontrado"
          description="Tente outro nome ou categoria."
        />
      ) : null}
    </div>
  );
};

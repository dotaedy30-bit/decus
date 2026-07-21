import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { IconSearch, IconClose, IconPackage } from '../components/Icons';
import { useDebounce } from '../hooks/useDebounce';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useCartStore } from '../context/cartStore';
import { useUIStore } from '../context/uiStore';
import type { SortOption } from '../types';
import styles from './Categories.module.css';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Mais relevantes' },
  { value: 'name', label: 'Nome' },
  { value: 'price-asc', label: 'Menor preco' },
  { value: 'price-desc', label: 'Maior preco' },
  { value: 'newest', label: 'Novidades' },
  { value: 'bestseller', label: 'Mais amados' },
];

export const Categories: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSlug = searchParams.get('slug') || '';
  const sortParam = (searchParams.get('sort') as SortOption) || 'relevance';
  const [searchText, setSearchText] = useState('');
  const debouncedSearch = useDebounce(searchText, 300);
  const addItem = useCartStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);

  const activeCategory = activeSlug ? (categories.find(c => c.slug === activeSlug) ?? null) : null;

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory && activeCategory.id !== 'all') {
      result = result.filter(p => p.category === activeCategory.id);
    }

    if (debouncedSearch) {
      const term = debouncedSearch.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term),
      );
    }

    const sorted = [...result];
    switch (sortParam) {
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
        break;
      case 'bestseller':
        sorted.sort((a, b) => (a.isBestSeller === b.isBestSeller ? 0 : a.isBestSeller ? -1 : 1));
        break;
      default:
        break;
    }
    return sorted;
  }, [activeCategory, debouncedSearch, sortParam]);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    addToast(`${product.name} adicionado ao carrinho`);
  };

  const updateParam = (key: string, value: string) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Categorias</h1>
        <p className={styles.subtitle}>Encontre o produto perfeito para voce</p>
      </div>

      <div className={styles.searchWrapper}>
        <IconSearch size={16} />
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Buscar produtos..."
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />
        {searchText && (
          <button className={styles.clearButton} onClick={() => setSearchText('')} type="button" aria-label="Limpar">
            <IconClose size={16} />
          </button>
        )}
      </div>

      <div className={styles.categoryScroll}>
        {categories.map(cat => {
          const isActive = cat.slug === activeSlug;
          return (
            <Link
              key={cat.id}
              to={`?slug=${cat.slug}`}
              className={`${styles.categoryPill} ${isActive ? styles.categoryPillActive : ''}`}
            >
              <img className={styles.pillImage} src={cat.image} alt={cat.name} />
              {cat.name}
            </Link>
          );
        })}
      </div>

      <div className={styles.controls}>
        <span className={styles.resultCount}>
          {filtered.length} {filtered.length === 1 ? 'produto' : 'produtos'} encontrados
        </span>
        <select
          className={styles.sortSelect}
          value={sortParam}
          onChange={e => updateParam('sort', e.target.value === 'relevance' ? '' : e.target.value)}
        >
          {sortOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {filtered.length > 0 ? (
        <div className={styles.productGrid}>
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<IconPackage size={48} />}
          title="Nenhum produto encontrado"
          description="Tente ajustar sua busca ou selecionar outra categoria."
          action={{
            label: 'Explorar produtos',
            onClick: () => { window.location.href = '/'; },
          }}
        />
      )}
    </div>
  );
};

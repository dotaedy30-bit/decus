import React, { useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { IconHeart } from '../components/Icons';
import { useFavoritesStore } from '../context/favoritesStore';
import { useCartStore } from '../context/cartStore';
import { useUIStore } from '../context/uiStore';
import { products } from '../data/products';
import styles from './Favorites.module.css';

export const Favorites: React.FC = () => {
  const favoriteIds = useFavoritesStore(s => s.ids);
  const addItem = useCartStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);

  const favoriteProducts = useMemo(
    () => products.filter(p => favoriteIds.includes(p.id)),
    [favoriteIds],
  );

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    addToast(`${product.name} adicionado ao carrinho`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>Favoritos</h1>
        {favoriteProducts.length > 0 && (
          <span className={styles.count}>
            {favoriteProducts.length} {favoriteProducts.length === 1 ? 'item' : 'itens'}
          </span>
        )}
      </div>

      {favoriteProducts.length > 0 ? (
        <div className={styles.productGrid}>
          {favoriteProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<IconHeart size={48} />}
          title="Lista de favoritos vazia"
          description="Voce ainda nao adicionou produtos aos favoritos."
          action={{
            label: 'Explorar produtos',
            onClick: () => { window.location.href = '/'; },
          }}
        />
      )}
    </div>
  );
};

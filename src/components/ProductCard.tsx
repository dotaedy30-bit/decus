import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconHeart, IconHeartFilled, IconPlusCircle, IconStarFilled } from './Icons';
import { useFavoritesStore } from '../context/favoritesStore';
import { formatPrice } from '../utils/format';
import type { Product } from '../types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const navigate = useNavigate();
  const toggleFavorite = useFavoritesStore(s => s.toggle);
  const isFavorite = useFavoritesStore(s => s.isFavorite(product.id));

  const handleCardClick = () => {
    navigate(`/produto/${product.slug}`);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const stars = Math.round(product.rating);

  return (
    <article className={styles.card} onClick={handleCardClick} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && handleCardClick()}>
      <div className={styles.imageContainer}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
          decoding="async"
        />
        <button
          className={styles.favoriteButton}
          onClick={handleFavorite}
          aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          type="button"
        >
          {isFavorite ? <IconHeartFilled size={20} /> : <IconHeart size={20} />}
        </button>
        {(product.isNew || product.isFeatured) && (
          <span className={`${styles.badge} ${product.isNew ? styles.badgeNew : styles.badgeFeatured}`}>
            {product.isNew ? 'Novidade' : 'Destaque'}
          </span>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.rating}>
          {[1, 2, 3, 4, 5].map(i => (
            <IconStarFilled
              key={i}
              size={14}
              className={`${styles.star} ${i <= stars ? styles.starFilled : ''}`}
            />
          ))}
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            className={styles.addButton}
            onClick={handleAddToCart}
            aria-label="Adicionar ao carrinho"
            type="button"
          >
            <IconPlusCircle size={24} />
          </button>
        </div>
      </div>
    </article>
  );
};

import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IconChevronLeft, IconHeart, IconHeartFilled, IconStar, IconStarFilled, IconCheck } from '../components/Icons';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { formatPrice } from '../utils/format';
import { useCartStore } from '../context/cartStore';
import { useFavoritesStore } from '../context/favoritesStore';
import { useUIStore } from '../context/uiStore';
import styles from './ProductDetail.module.css';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore(s => s.addItem);
  const isFavorite = useFavoritesStore(s => s.isFavorite);
  const toggleFavorite = useFavoritesStore(s => s.toggle);
  const addToast = useUIStore(s => s.addToast);

  const [quantity, setQuantity] = useState(1);

  const product = useMemo(() => products.find(p => p.slug === slug), [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [slug]);

  const category = useMemo(
    () => (product ? categories.find(c => c.id === product.category) : null),
    [product],
  );



  const handleAddToCart = (p: typeof products[0]) => {
    addItem(p);
    addToast(`${p.name} adicionado ao carrinho`);
  };

  if (!product) {
    return (
      <div className={styles.page}>
        <div className={styles.topBar}>
          <button className={styles.backButton} onClick={() => navigate(-1)} type="button">
            <IconChevronLeft size={20} />
            Voltar
          </button>
        </div>
        <div className={styles.notFound}>
          <p>Produto nao encontrado</p>
        </div>
      </div>
    );
  }

  const favorited = isFavorite(product.id);
  const handleBuyNow = () => {
    addItem(product, quantity);
    navigate('/carrinho');
  };

  const decrement = () => setQuantity(q => Math.max(1, q - 1));
  const increment = () => setQuantity(q => Math.min(product.stock, q + 1));

  const fullStars = Math.floor(product.rating);

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <button className={styles.backButton} onClick={() => navigate(-1)} type="button">
          <IconChevronLeft size={20} />
          Voltar
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.imageSection}>
          <div className={styles.imageWrapper}>
            <ImageWithFallback src={product.image} alt={product.name} />
          </div>
        </div>

        <div className={styles.infoSection}>
          {category && (
            <Link to={`/categorias?slug=${category.slug}`} className={styles.categoryLink}>
              {category.name}
            </Link>
          )}

          <h1 className={styles.productName}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map(i => (
                i <= fullStars
                  ? <IconStarFilled key={i} size={16} className={styles.starFilled} />
                  : <IconStar key={i} size={16} className={styles.starEmpty} />
              ))}
            </div>
            <span className={styles.reviewCount}>
              ({product.reviewCount} {product.reviewCount === 1 ? 'avaliacao' : 'avaliacoes'})
            </span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.stock > 0 ? (
              product.stock <= 5
                ? <span className={styles.stockLow}>Apenas {product.stock} em estoque</span>
                : <span className={styles.stock}>Em estoque</span>
            ) : (
              <span className={styles.stockLow}>Fora de estoque</span>
            )}
          </div>

          <div className={styles.descriptionsSection}>
            <div>
              <h3 className={styles.sectionTitle}>Descricao</h3>
              <p className={styles.sectionText}>{product.description}</p>
            </div>

            {product.benefits.length > 0 && (
              <div>
                <h3 className={styles.sectionTitle}>Beneficios</h3>
                <ul className={styles.benefitsList}>
                  {product.benefits.map((b, i) => (
                    <li key={i} className={styles.benefitItem}>
                      <IconCheck size={16} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className={styles.sectionTitle}>Como usar</h3>
              <p className={styles.sectionText}>{product.howToUse}</p>
            </div>

            <div>
              <h3 className={styles.sectionTitle}>Cuidados</h3>
              <p className={styles.sectionText}>{product.care}</p>
            </div>
          </div>

          <div className={styles.actions}>
            <div className={styles.quantityRow}>
              <button className={styles.qtyButton} onClick={decrement} disabled={quantity <= 1} type="button">-</button>
              <span className={styles.qtyValue}>{quantity}</span>
              <button className={styles.qtyButton} onClick={increment} disabled={quantity >= product.stock} type="button">+</button>
            </div>

            <div className={styles.buttonRow}>
              <button
                className={styles.favButton}
                onClick={() => toggleFavorite(product.id)}
                type="button"
                aria-label="Favoritar"
              >
                {favorited ? <IconHeartFilled size={20} /> : <IconHeart size={20} />}
              </button>
              <button className={styles.addToCartButton} onClick={() => handleAddToCart(product)} type="button">
                Adicionar ao carrinho
              </button>
            </div>

            <button className={styles.buyNowButton} onClick={handleBuyNow} type="button">
              Comprar agora
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

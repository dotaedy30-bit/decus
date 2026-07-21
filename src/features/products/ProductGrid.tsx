import type { Product } from '../../types';
import { useCartStore } from '../../context/cartStore';
import { useUIStore } from '../../context/uiStore';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
  columns?: number;
}

export default function ProductGrid({ products, columns = 2 }: ProductGridProps) {
  const addItem = useCartStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);

  return (
    <div
      className={styles.grid}
      style={{ '--columns': columns } as React.CSSProperties}
    >
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={() => {
            addItem(product);
            addToast(`${product.name} adicionado ao carrinho`);
          }}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: () => void }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
        </p>
        <button type="button" className={styles.addButton} onClick={onAddToCart}>
          Adicionar
        </button>
      </div>
    </article>
  );
}

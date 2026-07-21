import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from '../components/Carousel';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { IconHeadset, IconTruck, IconStore, IconStar, IconCheck } from '../components/Icons';
import { carouselSlides } from '../data/carousel';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useCartStore } from '../context/cartStore';
import { useUIStore } from '../context/uiStore';
import styles from './Home.module.css';

const benefits = [
  {
    title: 'Frete via Delivery',
    desc: 'Entregamos seu pedido com seguranca e rapidez.',
    icon: <IconTruck size={40} />,
  },
  {
    title: 'Retirada Gratuita',
    desc: 'Retire seu pedido sem custo adicional.',
    icon: <IconStore size={40} />,
  },
  {
    title: 'Qualidade Premium',
    desc: 'Produtos selecionados com o maximo de cuidado.',
    icon: <IconStar size={40} />,
  },
  {
    title: 'Atendimento Personalizado',
    desc: 'Tire duvidas e receba recomendacoes especiais.',
    icon: <IconCheck size={40} />,
  },
];

const categoryProducts = categories
  .filter(cat => cat.id !== 'all')
  .map(cat => ({
    category: cat,
    products: products.filter(p => p.category === cat.id),
  }))
  .filter(({ products }) => products.length > 0);

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const addItem = useCartStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    addToast(`${product.name} adicionado ao carrinho`);
  };

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.benefits && p.benefits.some(b => b.toLowerCase().includes(q)))
    );
  }, [searchQuery]);

  const featured = products.filter(p => p.isFeatured);
  const bestSellers = products.filter(p => p.isBestSeller);
  const newProducts = products.filter(p => p.isNew);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className={styles.page}>
      <div className={styles.searchSection}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {isSearching && filteredProducts ? (
        <section className={styles.searchResults}>
          <p className={styles.searchResultCount}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'resultado' : 'resultados'} para &ldquo;{searchQuery}&rdquo;
          </p>
          {filteredProducts.length > 0 ? (
            <div className={styles.searchGrid}>
              {filteredProducts.map(product => (
                <div key={product.id} className={styles.scrollItem}>
                  <ProductCard product={product} onAddToCart={handleAddToCart} />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptySearch}>
              <p className={styles.emptyTitle}>Nenhum produto encontrado.</p>
              <p className={styles.emptySub}>Tente pesquisar por outro nome ou categoria.</p>
              <button
                type="button"
                className={styles.clearSearchBtn}
                onClick={() => setSearchQuery('')}
              >
                LIMPAR PESQUISA
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          <section className={styles.section}>
            <Carousel slides={carouselSlides} />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Categorias</h2>
              <Link to="/categorias" className={styles.sectionLink}>Ver todas</Link>
            </div>
            <div className={styles.horizontalScroll}>
              {categories.map(cat => (
                <Link key={cat.id} to={`/categorias?slug=${cat.slug}`} className={styles.categoryCard}>
                  <img className={styles.categoryImage} src={cat.image} alt={cat.name} loading="lazy" />
                  <span className={styles.categoryName}>{cat.name}</span>
                </Link>
              ))}
            </div>
          </section>

          {featured.length > 0 && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Destaques para voce</h2>
                <Link to="/categorias?slug=tudo-por-12&sort=destaques" className={styles.sectionLink}>Ver mais</Link>
              </div>
              <div className={styles.horizontalScroll}>
                {featured.map(product => (
                  <div key={product.id} className={styles.scrollItem}>
                    <ProductCard product={product} onAddToCart={handleAddToCart} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {bestSellers.length > 0 && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Mais amados</h2>
                <Link to="/categorias?slug=tudo-por-12&sort=mais-amados" className={styles.sectionLink}>Ver mais</Link>
              </div>
              <div className={styles.horizontalScroll}>
                {bestSellers.map(product => (
                  <div key={product.id} className={styles.scrollItem}>
                    <ProductCard product={product} onAddToCart={handleAddToCart} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {newProducts.length > 0 && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Novidades</h2>
                <Link to="/categorias?slug=tudo-por-12&sort=novidades" className={styles.sectionLink}>Ver mais</Link>
              </div>
              <div className={styles.horizontalScroll}>
                {newProducts.map(product => (
                  <div key={product.id} className={styles.scrollItem}>
                    <ProductCard product={product} onAddToCart={handleAddToCart} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {categoryProducts.map(({ category, products: catProds }) => (
            <section key={category.id} className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Produtos de {category.name.toLowerCase()}</h2>
                <Link to={`/categorias?slug=${category.slug}`} className={styles.sectionLink}>Ver mais</Link>
              </div>
              <div className={styles.horizontalScroll}>
                {catProds.map(product => (
                  <div key={product.id} className={styles.scrollItem}>
                    <ProductCard product={product} onAddToCart={handleAddToCart} />
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section className={styles.benefits}>
            {benefits.map((b, i) => (
              <div key={i} className={styles.benefitCard}>
                <div className={styles.benefitIconWrapper}>{b.icon}</div>
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitDesc}>{b.desc}</p>
              </div>
            ))}
          </section>

          <section className={styles.contact}>
            <IconHeadset size={48} />
            <h2 className={styles.contactTitle}>Atendimento</h2>
            <p className={styles.contactText}>
              Tem duvidas ou quer uma recomendacao personalizada? Nosso time esta pronto para ajudar voce a encontrar o produto perfeito.
            </p>
            <a
              href="https://wa.me/5511999998888"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactButton}
            >
              Fale conosco
            </a>
          </section>

          <footer className={styles.footer}>
            <div className={styles.footerBrand}>Decus</div>
            <p className={styles.footerCredit}>
              Tecnologia e desenvolvimento: <a href="https://vayped.com" target="_blank" rel="noopener noreferrer">VayPed</a> / <a href="#" target="_blank" rel="noopener noreferrer">Edy Marques Freelancer</a>
            </p>
          </footer>
        </>
      )}
    </div>
  );
};

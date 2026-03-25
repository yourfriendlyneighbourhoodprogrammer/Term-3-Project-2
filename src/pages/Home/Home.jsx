import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import useProducts from '../../hooks/useProducts';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import './Home.css';

const Home = () => {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="home-page">
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            Discover Amazing <span className="highlight">Products</span>
          </h1>
          <p>
            Shop the latest trends with the best deals. Quality products,
            unbeatable prices.
          </p>
          <Link to="/products" className="hero-cta">
            Shop Now <FiArrowRight />
          </Link>
        </motion.div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="view-all">
            View All <FiArrowRight />
          </Link>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>Failed to load products. Please try again later.</p>
          </div>
        )}

        {!loading && !error && <ProductGrid products={featuredProducts} />}
      </section>
    </div>
  );
};

export default Home;

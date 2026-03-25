import { useState, useMemo } from 'react';
import useProducts from '../../hooks/useProducts';
import useDebounce from '../../hooks/useDebounce';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { PRICE_RANGES } from '../../utils/helpers';
import './Products.css';

const Products = () => {
  const { products, categories, loading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [activeTab, setActiveTab] = useState('all');

  const debouncedSearch = useDebounce(searchQuery, 300);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedCategory(tab);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter((p) =>
        p.title.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price range filter
    const priceRange = PRICE_RANGES[selectedPriceRange];
    if (priceRange) {
      result = result.filter(
        (p) => p.price >= priceRange.min && p.price <= priceRange.max
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return result;
  }, [products, debouncedSearch, selectedCategory, selectedPriceRange, sortBy]);

  return (
    <div className="products-page">
      <div className="products-container">
        <h1 className="products-title">All Products</h1>

        <div className="products-toolbar">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <Filters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={(cat) => {
              setSelectedCategory(cat);
              setActiveTab(cat);
            }}
            selectedPriceRange={selectedPriceRange}
            onPriceRangeChange={setSelectedPriceRange}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        <div className="category-tabs">
          <button
            className={`tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => handleTabChange('all')}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab ${activeTab === cat ? 'active' : ''}`}
              onClick={() => handleTabChange(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>Failed to load products: {error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="results-count">{filteredProducts.length} products found</p>
            <ProductGrid products={filteredProducts} />
          </>
        )}
      </div>
    </div>
  );
};

export default Products;

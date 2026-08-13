import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../services/productApi';
import { postNLFilter } from '../services/aiApi';
import { ProductGrid } from '../components/ProductGrid';
import { FilterSidebar } from '../components/FilterSidebar';
import { SortDropdown } from '../components/SortDropdown';
import { SearchBar } from '../components/SearchBar';
import { Pagination } from '../components/Pagination';
import { SkeletonProductGrid } from '../components/SkeletonLoaders';

export const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1 });

  // Filters State
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 5000);
  const [minRating, setMinRating] = useState(searchParams.get('rating') || '');
  const [minDiscount, setMinDiscount] = useState(searchParams.get('discount') || '');
  const [sortOption, setSortOption] = useState('newest');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [aiParsing, setAiParsing] = useState(false);

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setSelectedCategory(searchParams.get('category') || '');
  }, [searchParams]);

  const fetchCatalog = async (currentPage = meta.page) => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        search: searchQuery || undefined,
        category: selectedCategory || undefined,
        brand: brand || undefined,
        maxPrice: maxPrice < 5000 ? maxPrice : undefined,
        rating: minRating || undefined,
        discount: minDiscount || undefined,
        inStock: inStockOnly ? 'true' : undefined,
        sort: sortOption,
        page: currentPage
      };

      const res = await getProducts(params);
      if (res.success && res.data) {
        const prods = Array.isArray(res.data) ? res.data : res.data.products || [];
        const pagination = res.data.pagination || res.meta || { total: prods.length, page: 1, pages: 1 };
        setProducts(prods);
        setMeta(pagination);
      }
    } catch (err) {
      setError(err.message || 'Failed to connect to backend server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog(1);
  }, [searchQuery, selectedCategory, brand, maxPrice, minRating, minDiscount, sortOption, inStockOnly]);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await getCategories();
        if (res.success && res.data?.categories) setCategories(res.data.categories);
      } catch (err) {
        console.warn('Failed to load categories');
      }
    };
    fetchCats();
  }, []);

  const handleNLFilter = async (queryText) => {
    if (!queryText.trim()) return;
    setAiParsing(true);
    try {
      const res = await postNLFilter(queryText);
      if (res.success && res.data?.extractedFilters) {
        const filters = res.data.extractedFilters;
        if (filters.category) setSelectedCategory(filters.category);
        if (filters.maxPrice) setMaxPrice(filters.maxPrice);
        if (filters.minRating) setMinRating(filters.minRating);
        if (filters.inStock) setInStockOnly(true);
      }
    } catch (err) {
      console.warn('AI Parsing failed:', err.message);
    } finally {
      setAiParsing(false);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setBrand('');
    setMaxPrice(5000);
    setMinRating('');
    setMinDiscount('');
    setInStockOnly(false);
    setSortOption('newest');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Search Header */}
      <div className="space-y-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Product Catalog & Smart Discovery
        </h1>

        <SearchBar
          value={searchQuery}
          onChange={(val) => setSearchQuery(val)}
          onNLFilter={handleNLFilter}
          aiParsing={aiParsing}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filter Sidebar */}
        <FilterSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          brand={brand}
          setBrand={setBrand}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          minRating={minRating}
          setMinRating={setMinRating}
          minDiscount={minDiscount}
          setMinDiscount={setMinDiscount}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          onReset={handleResetFilters}
        />

        {/* Product Grid & Controls */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-gray-800">
            <span className="text-xs text-gray-400">
              Showing <strong className="text-white font-bold">{products.length}</strong> of {meta.total} products
            </span>
            <SortDropdown value={sortOption} onChange={(val) => setSortOption(val)} />
          </div>

          {loading ? (
            <SkeletonProductGrid count={6} />
          ) : (
            <ProductGrid products={products} loading={loading} error={error} />
          )}

          {meta.pages > 1 && (
            <Pagination
              currentPage={meta.page}
              totalPages={meta.pages}
              onPageChange={(p) => fetchCatalog(p)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

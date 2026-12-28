import { useEffect, useMemo, useState } from "react";
import { fetchCategories, fetchProducts } from "../api/products";
import ErrorState from "../components/ErrorState";
import FilterSortBar from "../components/FilterSortBar";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";
import type { Product } from "../types/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const loadData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [prods, cats] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);
      setProducts(prods);
      setCategories(cats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesSearch = p.title
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());
      const matchesCategory = category === "all" || p.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortOrder === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, debouncedSearch, category, sortOrder]);

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setSortOrder("");
  };

  if (isLoading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <main className="container">
      <h1>Products</h1>

      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <FilterSortBar
          categories={categories}
          category={category}
          sortOrder={sortOrder}
          onCategoryChange={setCategory}
          onSortChange={setSortOrder}
        />
      </div>

      {visibleProducts.length === 0 ? (
        <div className="status-box">
          <p>No products found.</p>
          <button className="btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
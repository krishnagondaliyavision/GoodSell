import { useEffect, useMemo, useState } from "react";
import { fetchCategories, fetchProducts } from "../api/products";
import ErrorState from "../components/ErrorState";
import FilterSortBar from "../components/FilterSortBar";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";
import type { Product } from "../types/product";

const ITEMS_PER_PAGE = 12;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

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

  // Reset to page 1 whenever search, category, or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, category, sortOrder]);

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

  const totalPages = Math.ceil(visibleProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = visibleProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setSortOrder("");
    setCurrentPage(1);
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
        <>
          <div className="grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn-sm"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                ← Prev
              </button>

              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                className="btn-sm"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
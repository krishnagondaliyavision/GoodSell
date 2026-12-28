import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchProductById } from "../api/products";
import ErrorState from "../components/ErrorState";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const loadProduct = async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchProductById(id);
      setProduct(data);
      setSelectedImage(data.thumbnail);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Product not found");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product);
    navigate("/cart");
  };

  if (isLoading) return <Loader />;
  if (error || !product) {
    return (
      <ErrorState message={error || "Product not found"} onRetry={loadProduct} />
    );
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="detail-layout">
        <div className="detail-gallery">
          <img
            src={selectedImage || product.thumbnail}
            alt={product.title}
            className="detail-main-img"
          />
          {product.images.length > 1 && (
            <div className="thumbnails">
              {product.images.map((img) => (
                <button
                  key={img}
                  type="button"
                  className={`thumb-btn ${selectedImage === img ? "active" : ""}`}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={product.title} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <p className="detail-category">{product.category}</p>
          <h1>{product.title}</h1>
          {product.brand && <p className="detail-brand">Brand: {product.brand}</p>}

          <p className="detail-price">
            ${product.price.toFixed(2)}{" "}
            <span className="discount">(-{product.discountPercentage}%)</span>
          </p>

          <p className="detail-rating">
            ★ {product.rating.toFixed(1)} · Stock: {product.stock}
          </p>
          <p className="detail-desc">{product.description}</p>

          <div className="btn-row">
            <button className="btn btn-primary" onClick={handleAddToCart}>
              {added ? "Added ✓" : "Add to Cart"}
            </button>
            <button className="btn btn-buy" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="card">
      <Link to={`/products/${product.id}`} className="card-link">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <div className="card-body">
          <h3>{product.title}</h3>
          <div className="card-meta">
            <span className="price">${product.price.toFixed(2)}</span>
            <span className="rating">★ {product.rating.toFixed(1)}</span>
          </div>
        </div>
      </Link>

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-primary btn-sm-full"
          onClick={handleAddToCart}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
        <button
          type="button"
          className="btn btn-buy btn-sm-full"
          onClick={handleBuyNow}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
import { useState,useEffect } from "react";
import {Link, useParams} from "react-router-dom";
import type {Product} from "../types/product";


export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Link to="/">Back to Products</Link>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} width= "250"/>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating}</p>
      <p>Description: {product.description}</p>
    </div>
  );
}
import type {Product} from "../types/product";
import { Link } from "react-router-dom";

type Props = {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
   <div className="card">
    <img src = {product.thumbnail} alt = {product.title} width= "150" height="150"/>
     <h3>{product.title}</h3>
     <p>Price: ${product.price}</p>
     <p>Rating: {product.rating}</p>
   </div>
  );
}
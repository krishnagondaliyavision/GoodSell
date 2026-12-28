import {Links,useParams} from "react-router-dom"

export default function ProductDetailPage() {
  const { id } = useParams();

  return (
    <div className="product-detail-page">
      <h1>Product Detail Page</h1>
      <p>Product ID: {id}</p>
    </div>
  );
}
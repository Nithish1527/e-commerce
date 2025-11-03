import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch product details');
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.title} added to cart!`);
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-details">
      <Link to="/" className="back-link">← Back to Products</Link>
      
      <div className="product-details-content">
        <div className="product-image-container">
          <img src={product.image} alt={product.title} className="product-detail-image" />
        </div>
        
        <div className="product-info">
          <h1 className="product-detail-title">{product.title}</h1>
          <p className="product-category">{product.category}</p>
          <div className="product-rating">
            Rating: {product.rating?.rate} ⭐ ({product.rating?.count} reviews)
          </div>
          <p className="product-detail-price">${product.price}</p>
          <p className="product-description">{product.description}</p>
          
          <button onClick={handleAddToCart} className="add-to-cart-detail-btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
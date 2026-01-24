import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(ShopContext);

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-image-link">
                <div className="product-image-container">
                    <img src={product.images[0]} alt={product.title} className="product-image" />
                </div>
            </Link>
            <div className="product-info">
                <h3 className="product-title">
                    <Link to={`/product/${product.id}`}>{product.title}</Link>
                </h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button
                    className="btn-primary add-to-cart-btn"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;

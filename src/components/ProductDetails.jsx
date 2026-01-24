import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ImageSlider from './ImageSlider';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, addToCart } = useContext(ShopContext);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(id));
        if (foundProduct) {
            setProduct(foundProduct);
        } else {
            // navigate('/'); // Redirect if not found (optional)
        }
    }, [id, products, navigate]);

    if (!product) return <div className="loading-state">Loading...</div>;

    return (
        <div className="container product-details-page">
            <div className="product-details-grid">
                <div className="product-gallery">
                    <ImageSlider images={product.images} />
                </div>

                <div className="product-info-column">
                    <button className="back-btn" onClick={() => navigate('/')}>
                        ← Back to Products
                    </button>

                    <h1 className="details-title">{product.title}</h1>
                    <p className="details-price">${product.price.toFixed(2)}</p>

                    <div className="details-description">
                        <p>{product.description}</p>
                    </div>

                    <div className="details-features">
                        <h3>Features</h3>
                        <ul>
                            {product.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>

                    <button
                        className="btn-primary details-add-btn"
                        onClick={() => addToCart(product)}
                    >
                        Add to Bag
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

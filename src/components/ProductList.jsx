import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = () => {
    const { products } = useContext(ShopContext);

    return (
        <div className="container product-list-page">
            <header className="page-header">
                <h1 className="heading-lg">New Arrivals.</h1>
                <p className="subheading">Thoughtfully designed for your workspace.</p>
            </header>

            <div className="product-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;

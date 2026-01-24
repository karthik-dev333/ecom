import React from 'react';
import ImageSlider from './ImageSlider';
import ProductList from './ProductList';
import './Home.css';

const Home = () => {
    const bannerImages = [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&h=600&q=80",
        "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1600&h=600&q=80",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&h=600&q=80"
    ];

    return (
        <div className="home-page">
            <div className="hero-slider-container">
                <ImageSlider images={bannerImages} />
                <div className="hero-overlay">
                    <h2>Elevate Your Workspace</h2>
                    <p>Discover our curated collection of premium office essentials.</p>
                </div>
            </div>
            <ProductList />
        </div>
    );
};

export default Home;

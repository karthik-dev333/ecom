import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import './Cart.css';

const Cart = () => {
    const {
        cart,
        isCartOpen,
        setIsCartOpen,
        cartTotal,
        removeFromCart,
        updateQuantity
    } = useContext(ShopContext);

    const navigate = useNavigate();

    if (!isCartOpen) return null;

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <div className="cart-overlay">
            <div className="cart-backdrop" onClick={() => setIsCartOpen(false)}></div>
            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2>Your Bag ({cart.length})</h2>
                    <button className="close-cart" onClick={() => setIsCartOpen(false)}>×</button>
                </div>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your bag is empty.</p>
                            <button onClick={() => setIsCartOpen(false)} className="start-shopping-btn">
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">
                                    <img src={item.images[0]} alt={item.title} />
                                </div>
                                <div className="cart-item-details">
                                    <h4>{item.title}</h4>
                                    <p className="item-price">${item.price.toFixed(2)}</p>

                                    <div className="qty-controls">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                </div>
                                <button
                                    className="remove-item"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="btn-primary checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;

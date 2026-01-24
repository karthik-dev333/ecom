import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import './Checkout.css';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useContext(ShopContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });

    if (cart.length === 0) {
        return (
            <div className="container empty-checkout">
                <h1>Your bag is empty.</h1>
                <button onClick={() => navigate('/')} className="btn-primary">
                    Continue Shopping
                </button>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock API call
        setTimeout(() => {
            alert('Order placed successfully! Thank you for your purchase.');
            clearCart();
            navigate('/');
        }, 1000);
    };

    return (
        <div className="container checkout-page">
            <h1 className="heading-md">Checkout</h1>

            <div className="checkout-grid">
                <div className="checkout-form-section">
                    <form onSubmit={handleSubmit} id="checkout-form">
                        <h2 className="section-title">Shipping Information</h2>
                        <div className="form-row">
                            <input
                                type="text" name="firstName" placeholder="First Name" required
                                value={formData.firstName} onChange={handleChange}
                            />
                            <input
                                type="text" name="lastName" placeholder="Last Name" required
                                value={formData.lastName} onChange={handleChange}
                            />
                        </div>
                        <input
                            type="email" name="email" placeholder="Email Address" required
                            value={formData.email} onChange={handleChange}
                        />
                        <input
                            type="text" name="address" placeholder="Address" required
                            value={formData.address} onChange={handleChange}
                        />
                        <div className="form-row">
                            <input
                                type="text" name="city" placeholder="City" required
                                value={formData.city} onChange={handleChange}
                            />
                            <input
                                type="text" name="zip" placeholder="ZIP Code" required
                                value={formData.zip} onChange={handleChange}
                            />
                        </div>

                        <h2 className="section-title">Payment Details</h2>
                        <input
                            type="text" name="cardNumber" placeholder="Card Number" required
                            value={formData.cardNumber} onChange={handleChange}
                        />
                        <div className="form-row">
                            <input
                                type="text" name="expiryDate" placeholder="MM/YY" required
                                value={formData.expiryDate} onChange={handleChange}
                            />
                            <input
                                type="text" name="cvv" placeholder="CVV" required
                                value={formData.cvv} onChange={handleChange}
                            />
                        </div>
                    </form>
                </div>

                <div className="checkout-summary">
                    <h2 className="section-title">Order Summary</h2>
                    <div className="summary-items">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item">
                                <span>{item.title} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <button type="submit" form="checkout-form" className="btn-primary place-order-btn">
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;

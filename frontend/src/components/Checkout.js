import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const { cartItems, total, clearCart } = useContext(CartContext);
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      setMessage('Please login before checking out.');
      return;
    }
    if (!address) {
      setMessage('Please enter a shipping address.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post(
        '/orders',
        { items: cartItems.map((item) => ({ productId: item._id, quantity: item.quantity })), shippingAddress: address },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      clearCart();
      navigate('/order-confirmation', { state: { order: response.data } });
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to complete checkout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content">
      <h1>Checkout</h1>
      <div className="checkout-grid">
        <section className="checkout-summary">
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item._id} className="checkout-item">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="checkout-total">Total: ${total.toFixed(2)}</div>
        </section>
        <section className="checkout-form">
          <form onSubmit={handleSubmit}>
            <label htmlFor="address">Shipping Address</label>
            <textarea
              id="address"
              rows="4"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            {message && <p className="error">{message}</p>}
            <button type="submit" disabled={loading}>
              {loading ? 'Placing order...' : 'Place Order'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Checkout;

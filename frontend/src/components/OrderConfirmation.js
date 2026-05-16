import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="page-content">
        <h1>Order confirmation</h1>
        <p>No order found.</p>
        <Link to="/">Return to shop</Link>
      </div>
    );
  }

  return (
    <div className="page-content">
      <h1>Order Confirmed</h1>
      <p>Thank you for your purchase! Your order has been placed successfully.</p>
      <div className="order-summary-card">
        <p>Order ID: {order._id}</p>
        <p>Total: ${order.total.toFixed(2)}</p>
        <p>Shipping Address: {order.shippingAddress}</p>
      </div>
      <Link to="/">Continue shopping</Link>
    </div>
  );
};

export default OrderConfirmation;

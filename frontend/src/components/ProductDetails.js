import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../context/CartContext';

const sampleProducts = [
  {
    _id: 'sample-1',
    name: 'Solar-Powered Bluetooth Speaker',
    description: 'Portable speaker with sun-charging and rich deep bass for outdoor adventures.',
    price: 69.99,
    image: 'https://via.placeholder.com/420x300?text=Solar+Speaker',
    stock: 10,
  },
  {
    _id: 'sample-2',
    name: 'Minimalist Smartwatch',
    description: 'Sleek fitness tracker with notifications, heart rate monitoring, and long battery life.',
    price: 119.0,
    image: 'https://via.placeholder.com/420x300?text=Smartwatch',
    stock: 8,
  },
  {
    _id: 'sample-3',
    name: 'Premium Travel Backpack',
    description: 'Water-resistant backpack with padded laptop protection and clever organizer pockets.',
    price: 89.5,
    image: 'https://via.placeholder.com/420x300?text=Travel+Backpack',
    stock: 12,
  },
  {
    _id: 'sample-4',
    name: 'Ambient Desk Lamp',
    description: 'Adjustable LED lamp with warm mood lighting and wireless charging base.',
    price: 39.99,
    image: 'https://via.placeholder.com/420x300?text=Desk+Lamp',
    stock: 14,
  },
  {
    _id: 'sample-5',
    name: 'Comfort Knit Throw',
    description: 'Soft and stylish blanket designed for relaxing evenings and cozy mornings.',
    price: 34.5,
    image: 'https://via.placeholder.com/420x300?text=Knit+Throw',
    stock: 20,
  },
  {
    _id: 'sample-6',
    name: 'Wireless Noise-Canceling Earbuds',
    description: 'Immersive audio experience with comfortable fit and crystal-clear calls.',
    price: 79.99,
    image: 'https://via.placeholder.com/420x300?text=Earbuds',
    stock: 5,
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        const sample = sampleProducts.find((item) => item._id === id);
        if (sample) {
          setProduct(sample);
        } else {
          setError('Product not found');
        }
      }
    };
    fetchProduct();
  }, [id]);

  if (error) return <div className="page-content error">{error}</div>;
  if (!product) return <div className="page-content">Loading product...</div>;

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="page-content product-detail-page">
      <div className="product-detail-card">
        <img src={product.image} alt={product.name} />
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <strong>${product.price.toFixed(2)}</strong>
          <p>Stock: {product.stock}</p>
          <div className="quantity-row">
            <label htmlFor="quantity">Quantity</label>
            <input
              id="quantity"
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            />
          </div>
          <button onClick={handleAdd} disabled={product.stock === 0}>
            {product.stock === 0 ? 'Out of stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

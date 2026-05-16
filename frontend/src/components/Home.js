import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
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

const Home = () => {
  const [products, setProducts] = useState(sampleProducts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        if (Array.isArray(response.data) && response.data.length > 0) {
          setProducts(response.data);
        } else {
          setError('No products available from the server. Showing curated picks.');
          setProducts(sampleProducts);
        }
      } catch (err) {
        setError('Unable to load products. Showing curated picks.');
        setProducts(sampleProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="page-content home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Curated shopping experience</p>
          <h1>Design your cart with premium essentials.</h1>
          <p className="hero-text">
            Browse top-rated products, add to your cart, and checkout securely with easy order tracking.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="#products">
              Shop Best Sellers
            </Link>
            <Link className="secondary-button" to="/cart">
              View Cart
            </Link>
          </div>
        </div>
        <div className="hero-highlight">
          <div className="highlight-card">
            <p>Fast delivery</p>
            <strong>Orders shipped within 24 hours</strong>
          </div>
          <div className="highlight-card">
            <p>Secure checkout</p>
            <strong>Encrypted payments and account safety</strong>
          </div>
        </div>
      </section>

      <section className="product-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured products</p>
            <h2>Fresh arrivals for every day.</h2>
          </div>
          {error && <span className="error-label">{error}</span>}
        </div>

        {loading ? (
          <div className="product-grid loading-grid">
            {new Array(6).fill(null).map((_, index) => (
              <div key={index} className="product-card skeleton-card" />
            ))}
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <article key={product._id} className="product-card">
                <Link to={`/product/${product._id}`} className="product-image-link">
                  <img src={product.image} alt={product.name} />
                </Link>
                <div className="product-card-body">
                  <div className="product-card-top">
                    <h3>{product.name}</h3>
                    <span className="stock-pill">{product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
                  </div>
                  <p>{product.description}</p>
                  <div className="product-footer">
                    <strong>${product.price.toFixed(2)}</strong>
                    <button onClick={() => addToCart(product)} disabled={product.stock === 0}>
                      {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

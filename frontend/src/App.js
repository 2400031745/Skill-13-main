import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // API base URL - will be set to relative path for production
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/products';

  // Fetch products from backend
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (err) {
      setError('Failed to fetch products. Make sure backend is running!');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle add product
  const handleAddProduct = async (productData) => {
    try {
      const response = await axios.post(API_URL, productData);
      setProducts([...products, response.data]);
      setShowForm(false);
      alert('Product added successfully!');
    } catch (err) {
      alert('Failed to add product!');
      console.error('Error:', err);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setProducts(products.filter(p => p.id !== id));
        alert('Product deleted successfully!');
      } catch (err) {
        alert('Failed to delete product!');
        console.error('Error:', err);
      }
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📦 Product Management System</h1>
        <p>Full Stack Application (Spring Boot + React)</p>
      </header>

      <div className="container">
        {error && <div className="error-message">{error}</div>}
        
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '➕ Add New Product'}
        </button>

        {showForm && (
          <ProductForm onSubmit={handleAddProduct} />
        )}

        {loading ? (
          <p className="loading">Loading products...</p>
        ) : (
          <ProductList 
            products={products} 
            onDelete={handleDeleteProduct}
            onRefresh={fetchProducts}
          />
        )}
      </div>
    </div>
  );
}

export default App;

import React from 'react';

function ProductList({ products, onDelete, onRefresh }) {
  return (
    <div>
      <button
        className="btn btn-secondary"
        onClick={onRefresh}
        style={{ marginBottom: '20px' }}
      >
        🔄 Refresh
      </button>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>📭 No products available. Add one to get started!</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              <p>
                <span className="label">Description:</span> {product.description}
              </p>
              <div className="product-price">₹{product.price?.toFixed(2) || '0.00'}</div>
              <p>
                <span className="label">Quantity:</span> {product.quantity || 0}
              </p>
              <div className="product-actions">
                <button
                  className="btn btn-danger"
                  onClick={() => onDelete(product.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;

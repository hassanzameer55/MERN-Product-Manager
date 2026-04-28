import axios from 'axios';

const API = 'http://localhost:5000/api/products';

export default function ProductList({ products, onDelete, onEdit }) {
  const handleDelete = async (id) => {
    if (window.confirm("CONFIRM REMOVAL?")) {
      try {
        await axios.delete(`${API}/${id}`);
        onDelete();
      } catch (err) {
        console.error("Error deleting product:", err);
      }
    }
  };

  const defaultImage = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop';

  return (
    <div style={{ marginTop: '4rem' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h2 style={{ fontFamily: 'Syncopate', fontSize: '2rem' }}>COLLECTION</h2>
        <div style={{ height: '2px', flex: 1, background: 'var(--border)' }}></div>
        <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--primary)' }}>
          {products.length} ITEMS
        </span>
      </header>

      {products.length === 0 ? (
        <div style={{ padding: '5rem', textAlign: 'center', border: '1px dashed var(--border)' }}>
          <p style={{ color: 'var(--text-muted)' }}>NO ITEMS IN CURRENT COLLECTION.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <div key={p._id} className="product-card">
              <div className="product-image-container">
                <img 
                  src={p.image || defaultImage} 
                  alt={p.name} 
                  className="product-image"
                  onError={(e) => { e.target.src = defaultImage; }}
                />
              </div>
              <div className="product-content">
                <div className="product-category">{p.category}</div>
                <h3 className="product-name">{p.name}</h3>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <span>IN STOCK</span>
                  <span>{p.stock} UNITS</span>
                </div>

                <div className="product-footer">
                  <div className="product-price">Rs. {Number(p.price).toLocaleString()}</div>
                  <div className="product-actions">
                    <button className="action-btn" onClick={() => onEdit(p)}>Edit</button>
                    <button className="action-btn" onClick={() => handleDelete(p._id)} style={{ color: '#ff4444' }}>Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

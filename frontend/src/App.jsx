import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

const API = 'http://localhost:5000/api/products';

export default function App() {
  const [products,    setProducts]    = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API);
      setProducts(res.data);
    } catch (err) {
      console.error("Backend connection error:", err);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  return (
    <div className="container">
      <header className="brand-header">
        <div>
          <h1>HASSAN <span style={{ color: 'white' }}>ELITE</span></h1>
          <p style={{ letterSpacing: '0.5em', fontSize: '0.7rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
            PREMIUM INVENTORY SYSTEM
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: '800' }}>STATUS: ONLINE</div>
          <div style={{ height: '4px', width: '60px', background: 'var(--primary)', marginLeft: 'auto', marginTop: '0.5rem' }}></div>
        </div>
      </header>

      <main>
        <ProductForm
          onSave={fetchProducts}
          editProduct={editProduct}
          setEditProduct={setEditProduct}
        />
        <ProductList
          products={products}
          onDelete={fetchProducts}
          onEdit={setEditProduct}
        />
      </main>
      
      <footer style={{ marginTop: '8rem', paddingBottom: '4rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Syncopate', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.3em' }}>
          &copy; 2026 ELITE E-COMMERCE LAB IMPLEMENTATION
        </p>
      </footer>
    </div>
  );
}

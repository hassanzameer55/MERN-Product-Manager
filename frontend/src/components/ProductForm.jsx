import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api/products';

export default function ProductForm({ onSave, editProduct, setEditProduct }) {
  const [form, setForm] = useState(
    { name: '', price: '', category: '', stock: '', image: '' }
  );

  useEffect(() => {
    if (editProduct) setForm(editProduct);
    else setForm({ name: '', price: '', category: '', stock: '', image: '' });
  }, [editProduct]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProduct) {
        await axios.put(`${API}/${editProduct._id}`, form);
        setEditProduct(null);
      } else {
        await axios.post(API, form);
      }
      setForm({ name: '', price: '', category: '', stock: '', image: '' });
      onSave();
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  return (
    <div className="form-section">
      <h2 style={{ marginBottom: '2rem', fontFamily: 'Syncopate', color: 'white' }}>
        {editProduct ? 'Modify Collection' : 'Add to Collection'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="input-group">
            <label>Product Title</label>
            <input name='name' placeholder='ENTER NAME' value={form.name} onChange={handleChange} required />
          </div>
          
          <div className="input-group">
            <label>Retail Price (Rs.)</label>
            <input name='price' type="number" placeholder='0.00' value={form.price} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Category Tag</label>
            <input name='category' placeholder='TAG' value={form.category} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Current Stock</label>
            <input name='stock' type="number" placeholder='QTY' value={form.stock} onChange={handleChange} />
          </div>

          <div className="input-group" style={{ gridColumn: 'span 2' }}>
            <label>Display Image URL</label>
            <input name='image' placeholder='https://image-link.com/photo.jpg' value={form.image} onChange={handleChange} />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }}>
          <button type='submit' className="btn btn-primary">
            {editProduct ? 'Update Item' : 'Add Item'}
          </button>
          {editProduct && (
            <button type='button' className="btn btn-secondary" onClick={() => setEditProduct(null)}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { products as initialProducts } from '../data/product';

export default function AdminPanel() {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState({ id: null, name: '', price: '', image: '' });
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAdd = () => {
    if (!form.name || !form.price || !form.image) return alert("All fields required!");
    const newProduct = {
      id: Date.now(),
      name: form.name,
      price: parseInt(form.price),
      image: form.image
    };
    setProducts([...products, newProduct]);
    setForm({ id: null, name: '', price: '', image: '' });
  };

  const handleEdit = (product) => {
    setForm(product);
    setIsEditing(true);
  };

  const handleUpdate = () => {
    setProducts(products.map(p => p.id === form.id ? form : p));
    setForm({ id: null, name: '', price: '', image: '' });
    setIsEditing(false);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div>
      <h2>Admin Panel - Product Management</h2>

      <div style={{ marginBottom: '1rem' }}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />
        {isEditing ? (
          <button onClick={handleUpdate}>Update</button>
        ) : (
          <button onClick={handleAdd}>Add Product</button>
        )}
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th><th>Price</th><th>Image</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td><img src={p.image} alt={p.name} width="50" /></td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useState } from 'react';
import { createItem } from '../api';

export default function ItemForm({ onItemAdded }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createItem(form);

    setForm({ name: '', description: '', price: '' });

    onItemAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <br /><br />

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <br /><br />

      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <br /><br />

      <button type="submit">Add Item</button>
    </form>
  );
}
import { useState } from 'react';
import axios from 'axios';

export default function AdminPanel() {
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', category: 'Electronics', description: '' });

  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('model', file);
    Object.keys(form).forEach(key => formData.append(key, form[key]));
    try {
      await axios.post('/api/products', formData);
      alert("Success! 3D Model Uploaded.");
    } catch (err) { alert("Upload Failed. Check Backend."); }
  };

  return (
    <div className="p-20 text-center">
      <h1 className="text-4xl font-black mb-10">ADMIN UPLOAD</h1>
      <form onSubmit={handleUpload} className="flex flex-col gap-4 max-w-md mx-auto">
        <input className="border p-4 rounded" type="text" placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
        <input className="border p-4 rounded" type="number" placeholder="Price" onChange={e => setForm({...form, price: e.target.value})} />
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button className="bg-black text-white p-4 rounded font-bold">UPLOAD MODEL</button>
      </form>
    </div>
  );
}

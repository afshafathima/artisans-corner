// src/components/ProductForm.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createProduct } from '../app/store';

export default function ProductForm() {
    const dispatch = useDispatch();
    const [form, setForm] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        stock: '',
        image: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) setForm((s) => ({ ...s, [name]: files[0] }));
        else setForm((s) => ({ ...s, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(form).forEach(([k, v]) => formData.append(k, v));
        dispatch(createProduct({ formData }));
        setForm({
            title: '',
            description: '',
            price: '',
            category: '',
            stock: '',
            image: null,
        });
    };

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <input name="title" placeholder="Title" required onChange={handleChange} value={form.title} />
            <textarea name="description" placeholder="Description" required onChange={handleChange} value={form.description} />
            <input type="number" name="price" placeholder="Price (₹)" required onChange={handleChange} value={form.price} />
            <input name="category" placeholder="Category" onChange={handleChange} value={form.category} />
            <input type="number" name="stock" placeholder="Stock" required onChange={handleChange} value={form.stock} />
            <input type="file" name="image" accept="image/*" onChange={handleChange} />
            <button type="submit">Add Product</button>
        </form>
    );
}

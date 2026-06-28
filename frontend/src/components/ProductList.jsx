// src/components/ProductList.jsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../app/store';

/**
 * Props
 *   products – optional static list (used by Dashboard); if omitted,
 *              the component falls back to Redux state.
 */
export default function ProductList({ products: propProducts }) {
    const dispatch = useDispatch();
    const { list, status, error } = useSelector((state) => state.products);

    // Load from Redux only when we don't have a static prop
    useEffect(() => {
        if (!propProducts && status === 'idle') dispatch(fetchProducts());
    }, [propProducts, status, dispatch]);

    if (status === 'loading') return <p>Loading products…</p>;
    if (status === 'failed') return <p className="error">{error}</p>;

    const items = propProducts || list;

    return (
        <section className="product-grid">
            {items.map((p) => (
                <article key={p._id} className="product-card">
                    {p.image && <img src={p.image} alt={p.title || p.name} />}
                    <h3>{p.title || p.name}</h3>
                    <p>{p.description}</p>
                    <strong>₹{p.price}</strong>
                </article>
            ))}
        </section>
    );
}

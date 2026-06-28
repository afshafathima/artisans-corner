// src/components/StoreInfo.jsx
import { useEffect, useState } from 'react';
import api from '../api/api';

export default function StoreInfo() {
    const [store, setStore] = useState(null);

    useEffect(() => {
        api
            .get('/stores/my')
            .then((res) => setStore(res.data.store))
            .catch(console.error);
    }, []);

    if (!store) return <p>Artisan Corner</p>;

    return (
        <section className="store-card">
            {store.logo && <img src={store.logo} alt={store.name} />}
            <h2>{store.name}</h2>
            <p>{store.description}</p>
        </section>
    );
}

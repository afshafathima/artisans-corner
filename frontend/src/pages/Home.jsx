// src/pages/Home.jsx
import Header from '../components/Header';
import ProductList from '../components/ProductList';

export default function Home() {
    return (
        <>
            <Header />
            <p className="description">
                Artisan Corner connects creators with customers, showcasing handcrafted goods and empowering local makers.
            </p>
            <main className="container">
                <h2>All Products</h2>
                <ProductList />
            </main>
        </>
    );
}

// src/pages/Dashboard.jsx
import Header from '../components/Header';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';
import StoreInfo from '../components/StoreInfo';

const products = [
    {
        _id: 1,
        name: 'Handmade Bamboo Basket',
        category: 'Home Decor',
        description: 'Eco‑friendly handcrafted bamboo basket.',
        price: 499,
        image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86',
    },
    {
        _id: 2,
        name: 'Clay Flower Vase',
        category: 'Pottery',
        description: 'Beautiful handmade clay vase.',
        price: 699,
        image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4',
    },
    {
        _id: 3,
        name: 'Wooden Wall Clock',
        category: 'Wood Craft',
        description: 'Hand‑carved wooden wall clock.',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
    },
];

export default function Dashboard() {
    return (
        <>
            <Header />
            <main className="container">
                <h2>Seller Dashboard</h2>
                <StoreInfo />
                <hr />
                <h3>Add a New Product</h3>
                <ProductForm />
                <hr />
                <h3>My Products</h3>
                <ProductList products={products} />
            </main>
        </>
    );
}

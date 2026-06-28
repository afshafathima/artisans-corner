// src/components/Header.jsx
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../app/store';

export default function Header() {
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <header className="header">
            <h1>Artisan Corner</h1>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <button onClick={handleLogout}>Logout</button>
            </nav>
        </header>
    );
}

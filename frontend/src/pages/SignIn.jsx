// src/pages/SignIn.jsx
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, register } from '../app/store';
import { Navigate } from 'react-router-dom';

export default function SignIn() {
    const dispatch = useDispatch();
    const { user, error, status } = useSelector((s) => s.auth);
    const [mode, setMode] = useState('login'); // login | register
    const [form, setForm] = useState({ email: '', password: '' });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (mode === 'login') dispatch(login(form));
        else dispatch(register({ ...form, role: 'seller' }));
    };

    if (user) return <Navigate to="/" replace />;

    return (
        <section className="auth-section">
            <h2>{mode === 'login' ? 'Sign In' : 'Register'}</h2>
            <form onSubmit={handleSubmit}>
                <input name="email" placeholder="Email" required onChange={handleChange} />
                <input type="password" name="password" placeholder="Password" required onChange={handleChange} />
                <button type="submit" disabled={status === 'loading'}>
                    {mode === 'login' ? 'Login' : 'Register'}
                </button>
            </form>
            {error && <p className="error">{error}</p>}
            <p>
                {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
                <button className="link-btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                    {mode === 'login' ? 'Register' : 'Login'}
                </button>
            </p>
        </section>
    );
}

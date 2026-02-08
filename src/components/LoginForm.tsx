import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch } from '../store';
import { fetchUsers, selectUsers, selectUserLoading, setCurrentUser } from '../store/UserSlice';

const LoginForm: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const users = useSelector(selectUsers);
    const loading = useSelector(selectUserLoading);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!users || users.length === 0) {
            dispatch(fetchUsers());
        }
    }, [dispatch]);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);

        if (loading) {
            setError('Please wait, loading users...');
            return;
        }

        if (!users || users.length === 0) {
            setError('No users loaded. Please try again.');
            dispatch(fetchUsers());
            return;
        }

        const inputEmail = email.trim().toLowerCase();
        const inputPassword = String(password);

        const found = users.find(u => {
            const uEmail = String((u as any).email ?? (u as any).Email ?? (u as any).username ?? '').trim().toLowerCase();
            const uPassword = String((u as any).password ?? (u as any).Password ?? '');
            return uEmail === inputEmail && uPassword === inputPassword;
        });
        if (!found) {
            setError('Invalid email or password');
            return;
        }

        dispatch(setCurrentUser(found));
        
        // เก็บ userId ใน localStorage สำหรับ restore เมื่อ refresh
        localStorage.setItem('auth:userId', String(found.id));
        
        if (found.rank?.toLowerCase() === 'admin') {
            navigate('/admin', { replace: true });
        } else {
            navigate('/HomepageForUser', { replace: true });
        }
    };

    return (
        <div className="relative z-20 w-full max-w-md p-8 space-y-6 bg-black/70 rounded-2xl shadow-xl">
            <h2 className="saira text-3xl font-bold text-center text-white">
                MEMBER LOGIN
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="quicksand block text-sm font-medium text-gray-300 mb-2">
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password" className="quicksand block text-sm font-medium text-gray-300 mb-2">
                        Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="flex items-center justify-end">
                    <a href="#" className="quicksand text-sm text-gray-400 hover:text-orange-400 transition duration-300">
                        Forgot Password?
                    </a>
                </div>

                <div>
                    <button
                        type="submit"
                        className="saira w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white 
                        bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition duration-300">
                        SIGN IN
                    </button>
                </div>
                {loading && (
                    <p className="text-center text-gray-300">Loading users...</p>
                )}
                {error && (
                    <p className="text-center text-red-400">{error}</p>
                )}
            </form>

            <p className="quicksand text-center text-sm text-gray-400">
                Not a member? <Link to="/Register" className="font-medium text-orange-400 hover:text-orange-300">Register Now</Link>
            </p>
        </div>
    );
};

export default LoginForm;
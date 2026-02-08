//RegisterForm.tsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';
import { addUser } from '../store/UserSlice';

const RegisterForm: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [form, setForm] = useState({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        username: '',
        password: '',
        rank: 'ลูกค้า',
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        try {
            const payload = {
                firstName: form.firstname.trim(),
                lastName: form.lastname.trim(),
                email: form.email.trim(),
                phone: Number(String(form.phone).trim()),
                username: (form.username?.trim() || form.email.trim()),
                password: form.password,
                rank: form.rank || 'user',
            } as any;

            if (!payload.firstName || !payload.lastName || !payload.email || !payload.password || Number.isNaN(payload.phone)) {
                throw new Error('Please fill in all required fields correctly');
            }

            await dispatch(addUser(payload)).unwrap();

            alert('Account created successfully');
            navigate('/login');
        } catch (err) {
            alert((err as Error).message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="relative z-20 w-full max-w-xl p-8 space-y-6 bg-black/70 rounded-2xl shadow-xl">
            <div className="flex">
                <button type="button" className="flex-1 py-3 text-white bg-gray-800 rounded-l-lg">Sign in</button>
                <button type="button" className="flex-1 py-3 text-white bg-orange-500 rounded-r-lg">Create an Account</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="quicksand block text-sm font-medium text-gray-300 mb-2">First name</label>
                    <input name="firstname" value={form.firstname} onChange={handleChange} className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500" required />
                </div>
                <div>
                    <label className="quicksand block text-sm font-medium text-gray-300 mb-2">Last name</label>
                    <input name="lastname" value={form.lastname} onChange={handleChange} className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500" required />
                </div>
                <div>
                    <label className="quicksand block text-sm font-medium text-gray-300 mb-2">Email*</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500" required />
                </div>
                <div>
                    <label className="quicksand block text-sm font-medium text  -gray-300 mb-2">Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500" required />
                </div>
                <div>
                    <label className="quicksand block text-sm font-medium text-gray-300 mb-2">Password*</label>
                    <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-lg focus:ring-orange-500 focus:border-orange-500" required />
                </div>

                <button type="submit" disabled={submitting} className="saira w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition duration-300">
                    {submitting ? 'CREATING...' : 'CREATE ACCOUNT'}
                </button>
            </form>

            <p className="quicksand text-center text-sm text-gray-400">
                Returning customer? <Link to="/" className="font-medium text-orange-400 hover:text-orange-300">Sign in</Link>
            </p>
        </div>
    );
};

export default RegisterForm;



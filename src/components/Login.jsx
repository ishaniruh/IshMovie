import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getUsers, setCurrentUser } from '../utils/localStorage';
import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const users = getUsers();
        const user = users.find(u => u.email === formData.email && u.password === formData.password);

        if (user) {
            setCurrentUser(user);
            navigate('/dashboard');
        } else {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-warm-black relative overflow-hidden">
            {/* Ambient Background Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="glass-card p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl shadow-black/50">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-4 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent border border-white/5 mb-6 shadow-inner">
                            <LogIn size={32} className="text-accent" />
                        </div>
                        <h1 className="text-4xl font-serif font-black text-cream mb-2 tracking-tight">Welcome Back</h1>
                        <p className="text-cream/40 font-medium">Enter your details to continue</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-cream/30 group-focus-within:text-accent transition-colors" size={20} />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-black/20 border border-white/5 rounded-2xl text-cream placeholder-cream/20 focus:outline-none focus:border-accent/50 focus:bg-black/40 transition-all font-medium"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-cream/30 group-focus-within:text-accent transition-colors" size={20} />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-black/20 border border-white/5 rounded-2xl text-cream placeholder-cream/20 focus:outline-none focus:border-accent/50 focus:bg-black/40 transition-all font-medium"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold text-center"
                            >
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-4 bg-accent text-warm-black font-black text-lg rounded-2xl hover:bg-white transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2 group"
                        >
                            Sign In
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <p className="mt-8 text-center text-cream/40 font-medium">
                        New to MovieMate?{' '}
                        <Link to="/register" className="text-accent hover:text-white transition-colors font-bold underline decoration-accent/30 underline-offset-4">
                            Create Account
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;

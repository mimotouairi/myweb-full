import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Shield, CheckCircle, UserCheck, Sparkles, XCircle, Search, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AuthPage = ({ mode = 'login' }) => {
    const [isLogin, setIsLogin] = useState(mode === 'login');
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    React.useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const error = params.get('error');
        if (error === 'already_registered') {
            toast.custom((t) => (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="max-w-md w-full glass-premium rounded-[24px] p-6 border border-red-500/20 flex items-center gap-4"
                >
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center border border-red-500/20">
                        <XCircle size={24} />
                    </div>
                    <div className="flex-1">
                        <p className="text-white text-sm font-bold mb-1">Account Exists</p>
                        <p className="text-zinc-500 text-xs mb-3">This Google account is already registered.</p>
                        <button 
                            onClick={() => { setIsLogin(true); toast.dismiss(t.id); }}
                            className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline"
                        >
                            Switch to Login
                        </button>
                    </div>
                </motion.div>
            ), { duration: 6000 });
            setIsLogin(true);
        } else if (error === 'auth_failed') {
            toast.error("Authentication failed. Please try again.");
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isLogin ? '/api/login' : '/api/register';
        const loadingToast = toast.loading(isLogin ? 'Authenticating...' : 'Creating account...');
        try {
            const res = await axios.post(`http://localhost:5000${endpoint}`, formData);
            localStorage.setItem('token', res.data.token);
            toast.dismiss(loadingToast);

            toast.custom((t) => (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full glass-premium rounded-[32px] overflow-hidden border border-emerald-500/20 shadow-[0_32px_64px_rgba(0,0,0,0.8)]`}
                >
                    <div className="bg-gradient-to-br from-emerald-500/10 to-transparent p-8 text-center">
                        <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)] mx-auto">
                            <CheckCircle size={40} className="text-emerald-400" />
                        </div>
                        
                        <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                                <Sparkles size={14} className="text-emerald-400" />
                                <p className="text-emerald-400/70 text-[10px] font-black uppercase tracking-[4px]">
                                    {!isLogin ? 'Exclusive Account Created' : 'Access Authorized'}
                                </p>
                            </div>
                            <h3 className="text-white font-bold text-2xl tracking-tight">
                                {!isLogin ? 'Welcome, New Elite' : 'Welcome Back'}
                            </h3>
                            <p className="text-zinc-400 text-sm font-medium">
                                Greetings, <span className="text-emerald-400 font-bold">{res.data.user.name}</span>
                            </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 w-full flex items-center justify-center gap-4 opacity-50">
                            <ShieldCheck size={14} className="text-zinc-500" />
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Flix Coder Priority Access</span>
                        </div>
                    </div>
                </motion.div>
            ), { duration: 5000 });

            setTimeout(() => navigate('/'), 1500);
        } catch (err) {
            const msg = err.response?.data?.message || 'Something went wrong';
            toast.error(msg, { id: loadingToast });
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-[#020205]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg glass-premium p-10 md:p-14 rounded-[50px] relative z-10 border border-white/10 shadow-2xl"
            >
                {/* Branding */}
                <div className="flex flex-col items-center mb-12">
                     <div className="relative mb-8">
                        <img src="/logo_fc.png" alt="FLIX CODER" className="w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] animate-float" />
                        <div className="absolute inset-0 bg-primary/20 blur-2xl -z-10" />
                    </div>
                    
                    <div className="text-center space-y-4">
                        <div className={`flex items-center justify-center space-x-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${isLogin ? 'bg-primary/10 text-primary border-primary/20' : 'bg-secondary/10 text-secondary border-secondary/20'}`}>
                            {isLogin ? 'Identification Required' : 'Authorization Protocol'}
                        </div>
                        <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter">
                            {isLogin ? 'Tactical ' : 'Join '}
                            <span className={isLogin ? 'text-primary italic-none' : 'text-secondary italic-none'}>
                                {isLogin ? 'Access' : 'Elite'}
                            </span>
                        </h2>
                    </div>
                </div>

                <div className="space-y-6 mb-10">
                    <a 
                        href={`http://localhost:5000/auth/google?mode=${isLogin ? 'login' : 'register'}`}
                        className="w-full flex items-center justify-center space-x-4 bg-white text-black py-5 rounded-[24px] font-black uppercase tracking-widest text-[10px] hover:bg-zinc-200 transition-all hover:scale-[1.02] shadow-xl"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        <span>Synchronize with Google</span>
                    </a>
                    
                    <div className="relative flex items-center py-4">
                        <div className="flex-grow border-t border-white/10"></div>
                        <span className="flex-shrink mx-6 text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">Manual Entry</span>
                        <div className="flex-grow border-t border-white/10"></div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                        <div className="relative group">
                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-white transition-colors" size={18} />
                            <input 
                                type="text" placeholder="FULL IDENTITY" required 
                                className="w-full bg-white/5 border-2 border-white/5 rounded-[24px] pl-16 pr-6 py-5 outline-none focus:border-white/20 transition-all font-bold text-white tracking-widest uppercase text-xs"
                                onChange={e => setFormData({...formData, name: e.target.value})}
                            />
                        </div>
                    )}
                    <div className="relative group">
                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-white transition-colors" size={18} />
                        <input 
                            type="email" placeholder="ENCRYPTED EMAIL" required 
                            className="w-full bg-white/5 border-2 border-white/5 rounded-[24px] pl-16 pr-6 py-5 outline-none focus:border-white/20 transition-all font-bold text-white tracking-widest uppercase text-xs"
                            onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                    <div className="relative group">
                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-white transition-colors" size={18} />
                        <input 
                            type="password" placeholder="SECURE PASSWORD" required 
                            className="w-full bg-white/5 border-2 border-white/5 rounded-[24px] pl-16 pr-6 py-5 outline-none focus:border-white/20 transition-all font-bold text-white tracking-widest uppercase text-xs"
                            onChange={e => setFormData({...formData, password: e.target.value})}
                        />
                    </div>

                    <button type="submit" className={`w-full btn-primary-cinematic !rounded-[24px] flex items-center justify-center group ${!isLogin ? '!bg-secondary !text-white' : ''}`}>
                        <span className="relative z-10 flex items-center gap-3">
                            {isLogin ? 'Grant Access' : 'Initialize Account'} 
                            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </span>
                    </button>
                </form>

                <div className="mt-12 text-center space-y-8">
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em]">
                        {isLogin ? "New Operator? " : "Existing Operator? "}
                        <button 
                            onClick={() => setIsLogin(!isLogin)}
                            className={`font-black hover:underline underline-offset-8 decoration-2 transition-colors ${isLogin ? 'text-primary' : 'text-secondary'}`}
                        >
                            {isLogin ? 'Request Access' : 'Authenticate Log'}
                        </button>
                    </p>
                    
                    <div className="pt-8 border-t border-white/5 flex items-center justify-center space-x-6 grayscale opacity-40">
                        <ShieldCheck size={16} />
                        <span className="text-[9px] font-black tracking-[0.4em] uppercase">Tactical SSL Encrypted</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthPage;

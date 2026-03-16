import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { CheckCircle, Sparkles, ShieldCheck } from 'lucide-react';

const LoginSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get('token');
        const name = searchParams.get('name');
        const email = searchParams.get('email');
        const picture = searchParams.get('picture');

        if (token) {
            // Dismiss any existing toasts (like loading or duplicates)
            toast.dismiss();

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ name, email, picture }));
            const isNew = searchParams.get('isNew') === 'true';
            
            toast.custom((t) => (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full glass-premium rounded-[32px] overflow-hidden border border-emerald-500/20 shadow-[0_32px_64px_rgba(0,0,0,0.8)]`}
                >
                    <div className="bg-gradient-to-br from-emerald-500/10 to-transparent p-8">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                                <CheckCircle size={40} className="text-emerald-400" />
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex items-center justify-center gap-2">
                                    <Sparkles size={14} className="text-emerald-400" />
                                    <p className="text-emerald-400/70 text-[10px] font-black uppercase tracking-[4px]">
                                        {isNew ? 'New Member Verified' : 'Access Granted'}
                                    </p>
                                </div>
                                <h3 className="text-white font-bold text-2xl tracking-tight">
                                    {isNew ? 'Welcome to the Elite' : 'Welcome Back'}
                                </h3>
                                <p className="text-zinc-400 text-sm font-medium">
                                    Greetings, <span className="text-emerald-400 font-bold">{name}</span>
                                </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 w-full flex items-center justify-center gap-4 opacity-50">
                                <ShieldCheck size={14} className="text-zinc-500" />
                                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Secured by FLIX CODER</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ), { duration: 5000 });

            setTimeout(() => {
                navigate('/');
            }, 1500);
        } else {
            navigate('/');
        }
    }, [searchParams, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center space-y-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                <h2 className="text-2xl font-bold gradient-text">Authenticating...</h2>
                <p className="text-zinc-400">Welcome back, FLIX CODER.</p>
            </div>
        </div>
    );
};

export default LoginSuccess;

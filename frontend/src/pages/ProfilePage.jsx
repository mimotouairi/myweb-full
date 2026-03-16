import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Shield, Calendar, Edit2, Save, X, Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ProfilePage = () => {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            const parsed = JSON.parse(savedUser);
            setUser(parsed);
            setNewName(parsed.name);
        }
    }, []);

    const handleUpdate = async () => {
        if (!newName.trim() || newName === user.name) {
            setIsEditing(false);
            return;
        }

        setLoading(true);
        const token = localStorage.getItem('token');
        try {
            const res = await axios.put('http://localhost:5000/api/user/profile', 
                { name: newName },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setUser(res.data.user);
            setIsEditing(false);
            
            // Trigger storage event for Navbar sync
            window.dispatchEvent(new Event('storage'));
            
            toast.success('Profile updated successfully', {
                style: {
                    background: '#09090b',
                    color: '#fff',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    borderRadius: '16px',
                },
                icon: <Sparkles className="text-emerald-400" size={20} />,
            });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 bg-background relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-[40px] p-8 md:p-12 border border-white/10 shadow-2xl"
                >
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary p-1 shadow-2xl shadow-primary/20">
                                <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-4xl font-bold text-primary overflow-hidden">
                                    {user.picture ? (
                                        <img 
                                            src={user.picture} 
                                            alt={user.name} 
                                            className="w-full h-full object-cover" 
                                            referrerPolicy="no-referrer"
                                        />
                                    ) : (
                                        user.name.charAt(0).toUpperCase()
                                    )}
                                </div>
                            </div>
                            {!isEditing && (
                                <button 
                                    onClick={() => setIsEditing(true)}
                                    className="absolute bottom-1 right-1 bg-white text-black p-2.5 rounded-full shadow-2xl hover:scale-110 transition-transform z-20"
                                >
                                    <Edit2 size={16} />
                                </button>
                            )}
                        </div>
                        
                        <div className="text-center md:text-left pt-4 flex-1">
                            <AnimatePresence mode="wait">
                                {isEditing ? (
                                    <motion.div 
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="space-y-4"
                                    >
                                        <div className="relative max-w-sm mx-auto md:mx-0">
                                            <input 
                                                type="text" 
                                                value={newName}
                                                onChange={(e) => setNewName(e.target.value)}
                                                className="w-full bg-white/5 border-2 border-primary/30 rounded-2xl px-6 py-3 text-2xl font-bold text-white outline-none focus:border-primary transition-all shadow-inner"
                                                placeholder="Enter your name"
                                                autoFocus
                                            />
                                            <div className="absolute -top-3 left-4 bg-background px-2 text-[10px] font-black uppercase tracking-widest text-primary">Display Identity</div>
                                        </div>
                                        <div className="flex items-center justify-center md:justify-start gap-3">
                                            <button 
                                                onClick={handleUpdate}
                                                disabled={loading}
                                                className="flex items-center gap-2 bg-primary text-black px-6 py-2.5 rounded-xl font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
                                            >
                                                {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                                                Save Changes
                                            </button>
                                            <button 
                                                onClick={() => { setIsEditing(false); setNewName(user.name); }}
                                                className="flex items-center gap-2 bg-white/5 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-white/10 transition-all border border-white/10"
                                            >
                                                <X size={18} />
                                                Cancel
                                            </button>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h1 className="text-4xl font-bold mb-2 gradient-text">{user.name}</h1>
                                        <p className="text-zinc-500 flex items-center justify-center md:justify-start gap-2 font-medium">
                                            <Shield size={16} className="text-primary" />
                                            Member of the FLIX CODER Elite
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all group hover:bg-white/10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    <User size={20} />
                                </div>
                                <h3 className="font-bold text-zinc-300">Authored Name</h3>
                            </div>
                            <p className="text-white font-medium pl-14 text-lg">{user.name}</p>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all group hover:bg-white/10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-secondary/10 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-black transition-colors">
                                    <Mail size={20} />
                                </div>
                                <h3 className="font-bold text-zinc-300">Registered Email</h3>
                            </div>
                            <p className="text-white font-medium pl-14 text-lg">{user.email}</p>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all group hover:bg-white/10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    <Calendar size={20} />
                                </div>
                                <h3 className="font-bold text-zinc-300">Member Since</h3>
                            </div>
                            <p className="text-white font-medium pl-14 text-lg">March 2024</p>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all group hover:bg-white/10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-secondary/10 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-black transition-colors">
                                    <Shield size={20} />
                                </div>
                                <h3 className="font-bold text-zinc-300">Security Vault</h3>
                            </div>
                            <p className="text-white font-medium pl-14 text-lg">256-bit AES Protected</p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-[30px] p-8 text-center border border-white/10 relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 opacity-5 text-primary group-hover:scale-110 transition-transform duration-700">
                            <Sparkles size={120} />
                        </div>
                        <h2 className="text-2xl font-bold mb-4 relative z-10">Elite Dashboard Access</h2>
                        <p className="text-zinc-400 text-sm max-w-lg mx-auto mb-8 relative z-10 leading-relaxed">
                            Welcome to the inner circle. Your digital presence is now unified and secured through the FLIX CODER ecosystem.
                        </p>
                        <button className="btn-primary px-10 py-4 font-black uppercase tracking-widest text-[10px] relative z-10 transition-all hover:shadow-[0_0_30px_rgba(244,114,182,0.3)]">Launch Main Portal</button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProfilePage;

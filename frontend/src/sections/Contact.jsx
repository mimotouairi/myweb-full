import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone, Zap, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Contact = () => {
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const loadingToast = toast.loading("Establishing Secure Connection...");
        
        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            toast.success("Connection Established. Objective Received. 🚀", { id: loadingToast });
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            toast.error("Signal Lost. Please Recalibrate and Retry.", { id: loadingToast });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-32 px-6 bg-[#020205] relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div className="space-y-12">
                    <div>
                        <h2 className="text-sm uppercase tracking-[0.6em] font-black text-secondary mb-6">Tactical Contact</h2>
                        <h3 className="text-6xl md:text-8xl font-black text-white leading-none uppercase italic tracking-tighter">
                            Open <span className="text-zinc-700 italic-none">Comms.</span>
                        </h3>
                    </div>
                    
                    <p className="text-zinc-400 text-xl font-medium leading-relaxed max-w-lg">
                        Ready to deploy your next high-performance digital asset? Let's synchronize and build something <span className="text-white font-bold italic">monumental</span>.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-center gap-6 group">
                            <div className="p-4 bg-white/5 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-black transition-all">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase font-black tracking-widest text-zinc-600">Digital Signal</h4>
                                <p className="text-lg font-bold text-white">tactical@FLIXCODER.net</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 group">
                            <div className="p-4 bg-white/5 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-black transition-all">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase font-black tracking-widest text-zinc-600">Operations Base</h4>
                                <p className="text-lg font-bold text-white">Distributed Node [Global]</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 glass-premium rounded-[30px] border border-white/5 inline-flex items-center gap-4">
                        <ShieldCheck className="text-emerald-400" size={24} />
                        <div>
                            <p className="text-xs font-black text-white uppercase tracking-widest">Quantum Encrypted</p>
                            <p className="text-[10px] text-zinc-500 font-bold">End-to-End Secure Transmission</p>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="glass-premium rounded-[50px] p-10 md:p-14 border border-white/10 shadow-2xl relative"
                >
                    <div className="absolute top-0 right-14 w-1 h-20 bg-gradient-to-b from-secondary to-transparent" />
                    
                    <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                        <div className="space-y-6">
                            <div className="relative group">
                                <input 
                                    name="name" type="text" 
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="OPERATOR NAME" 
                                    className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-6 py-5 outline-none focus:border-secondary/50 transition-all font-bold text-white tracking-widest uppercase text-xs" 
                                    required 
                                />
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-800 opacity-0 group-focus-within:opacity-100 transition-opacity"><Zap size={16} /></div>
                            </div>
                            
                            <div className="relative group">
                                <input 
                                    name="email" type="email" 
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    placeholder="ENCRYPTED EMAIL" 
                                    className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-6 py-5 outline-none focus:border-secondary/50 transition-all font-bold text-white tracking-widest uppercase text-xs" 
                                    required 
                                />
                            </div>

                            <div className="relative group">
                                <textarea 
                                    name="message" rows="5" 
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    placeholder="MISSION PARAMETERS" 
                                    className="w-full bg-white/5 border-2 border-white/5 rounded-[30px] px-6 py-6 outline-none focus:border-secondary/50 transition-all font-bold text-white tracking-widest uppercase text-xs resize-none" 
                                    required
                                ></textarea>
                            </div>
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full btn-primary-cinematic !bg-secondary !text-white flex items-center justify-center gap-4 group hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                        >
                            {loading ? "INITIALIZING..." : "EXECUTE TRANSMISSION"}
                            <Send className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" size={20} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, ArrowRight } from 'lucide-react';
import axios from 'axios';

const Projects = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const dummy = [
            { id: 1, title: "Nexus OS Dashboard", description: "Elite-level glassmorphism UI for high-velocity data analytics and real-time visualization.", tech: ["React", "D3.js", "Framer"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" },
            { id: 2, title: "Quantum API Store", description: "A secure, low-latency developer marketplace for trading high-performance algorithmic modules.", tech: ["Express", "Stripe", "Next.js"], image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=80" },
            { id: 3, title: "Cyber-Sentinel", description: "Real-time threat detection system with an advanced tactical operator interface.", tech: ["Rust", "Wasm", "React"], image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" },
        ];
        
        axios.get('http://localhost:5000/api/projects')
            .then(res => setProjects(res.data.length > 0 ? res.data : dummy))
            .catch(() => setProjects(dummy));
    }, []);

    return (
        <section id="projects" className="py-32 px-6 bg-[#020205]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <div className="max-w-2xl">
                        <h2 className="text-sm uppercase tracking-[0.5em] font-black text-primary mb-4">Operations Log</h2>
                        <h3 className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter uppercase italic">
                            Tactical <span className="text-zinc-600 italic-none">Portfolio.</span>
                        </h3>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group flex flex-col h-full glass-premium rounded-[48px] overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-700 cursor-pointer"
                        >
                            <div className="h-64 relative overflow-hidden">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 group-hover:rotate-1 transition-transform duration-1000" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                <div className="absolute top-6 right-6 flex space-x-2">
                                    <div className="p-3 bg-black/50 backdrop-blur-xl rounded-2xl border border-white/10 text-white hover:text-primary transition-colors">
                                        <ExternalLink size={18} />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-10 flex-1 flex flex-col justify-between">
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-1 bg-primary rounded-full" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Project_{project.id < 10 ? `0${project.id}` : project.id}</span>
                                    </div>
                                    <h4 className="text-3xl font-black text-white leading-none uppercase tracking-tight group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h4>
                                    <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 font-medium">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.tech.map(t => (
                                            <span key={t} className="text-[9px] font-black uppercase tracking-widest px-4 py-2 bg-white/5 rounded-xl text-zinc-500 group-hover:text-zinc-300 group-hover:bg-white/10 transition-all">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between group/btn">
                                    <span className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-white">
                                        Initialize Access <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform text-primary" />
                                    </span>
                                    <Layers size={18} className="text-zinc-800" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

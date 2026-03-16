import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Rocket, Terminal, Database, Cloud } from 'lucide-react';

const About = () => {
    const stats = [
        { label: "Elite Projects", value: "50+", color: "text-primary" },
        { label: "Tactical Experience", value: "8Y", color: "text-secondary" },
        { label: "Systems Engineered", value: "20+", color: "text-emerald-400" },
    ];

    const techStack = [
        { name: "Frontend Mastery", icon: <Globe size={24} />, items: ["React", "Next.js", "Framer Motion", "Three.js"] },
        { name: "Backend Architecture", icon: <Terminal size={24} />, items: ["Node.js", "Express", "Rust", "Go"] },
        { name: "Data Logic", icon: <Database size={24} />, items: ["PostgreSQL", "Redis", "MongoDB", "Prisma"] },
        { name: "Cloud Strategy", icon: <Cloud size={24} />, items: ["AWS", "Docker", "Kubernetes", "Nginx"] },
    ];

    return (
        <section id="about" className="py-32 px-6 bg-[#020205] relative overflow-hidden">
            {/* Background branding subtle logo */}
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                <img src="/logo_fc.png" alt="" className="w-[800px] grayscale" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10"
                    >
                        <div>
                            <h2 className="text-sm uppercase tracking-[0.6em] font-black text-primary mb-6">Tactical Overview</h2>
                            <h3 className="text-6xl md:text-8xl font-black text-white leading-none uppercase italic tracking-tighter">
                                Behind the <span className="text-zinc-700 italic-none">Logic.</span>
                            </h3>
                        </div>

                        <p className="text-zinc-400 text-xl leading-relaxed max-w-xl font-medium">
                            I am <span className="text-white font-bold">FLIX CODER</span>, a digital architect specializing in the creation of ultra-performance systems and high-end cinematic interfaces. My mission is to push the tactical boundaries of what's possible in the modern web ecosystem.
                        </p>

                        <div className="grid grid-cols-3 gap-6 pt-10">
                            {stats.map(stat => (
                                <div key={stat.label} className="glass-premium p-6 rounded-[30px] border border-white/5 group hover:border-white/10 transition-all">
                                    <h4 className={`text-3xl font-black mb-1 ${stat.color}`}>{stat.value}</h4>
                                    <p className="text-[10px] uppercase font-black tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {techStack.map((stack, idx) => (
                            <motion.div
                                key={stack.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-premium p-8 rounded-[40px] border border-white/5 hover:bg-white/[0.03] transition-all group"
                            >
                                <div className="p-4 bg-white/5 rounded-2xl w-fit text-primary mb-8 group-hover:bg-primary group-hover:text-black transition-all">
                                    {stack.icon}
                                </div>
                                <h4 className="text-xl font-black text-white mb-6 uppercase tracking-tight">{stack.name}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {stack.items.map(item => (
                                        <span key={item} className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black tracking-widest text-zinc-500 uppercase border border-white/5 group-hover:border-white/10 transition-all">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

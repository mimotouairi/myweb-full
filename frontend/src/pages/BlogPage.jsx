import React, { useEffect } from 'react';
import Blog from '../sections/Blog';

const BlogPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-20 bg-[#020205]">
            <div className="py-24 px-6 max-w-7xl mx-auto text-center">
                <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-8">
                    The <span className="text-primary italic-none">Elite</span> Journal
                </h1>
                <p className="text-zinc-500 text-lg max-w-2xl mx-auto font-medium">
                    Insights, engineering deep-dives, and visionary perspectives on the future of digital architecture.
                </p>
            </div>
            <Blog />
            <div className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
                <div className="glass-premium rounded-[40px] p-12 text-center bg-gradient-to-br from-secondary/10 to-transparent">
                    <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">Stay synchronized with the future.</h2>
                    <p className="text-zinc-400 mb-8 max-w-lg mx-auto leading-relaxed">Join the exclusive newsletter and receive technical insights delivered directly to your tactical interface.</p>
                    <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                        <input type="email" placeholder="tactical@nexus.net" className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-secondary transition-all text-white" />
                        <button className="btn-primary-cinematic !bg-secondary !text-white !rounded-2xl">Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogPage;

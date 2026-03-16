import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Bookmark } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: "The Future of Web Architecture",
      excerpt: "Exploring the shift towards Edge computing and cinematic UI experiences in 2024.",
      author: "FLIX CODER",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      category: "Innovation"
    },
    {
      title: "Mastering Design Systems",
      excerpt: "Building elite, scalable UI kits that bridge the gap between design and engineering.",
      author: "FLIX CODER",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      category: "Engineering"
    },
    {
      title: "AI Integrity in Development",
      excerpt: "How to integrate large language models while maintaining code safety and performance.",
      author: "Flix Cder",
      date: "March 05, 2024",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      category: "AI & Future"
    }
  ];

  return (
    <section id="blog" className="py-24 px-6 bg-[#020205]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm uppercase tracking-[0.4em] font-black text-secondary mb-4">Elite Journal</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white leading-none">
              Knowledge <span className="text-zinc-500 italic">Vault.</span>
            </h3>
          </div>
          <button className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors group">
            Browse All Records <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col h-full glass-premium rounded-[40px] overflow-hidden border border-white/5 hover:border-secondary/30 transition-all duration-700"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-black/80 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest text-secondary border border-secondary/20">
                  {post.category}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                  </div>
                  <h4 className="text-2xl font-black text-white mb-4 group-hover:text-secondary transition-colors leading-tight">
                    {post.title}
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white cursor-pointer group-hover:text-secondary transition-colors">
                    Access Data <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </span>
                  <Bookmark size={16} className="text-zinc-700 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code, Smartphone, Rocket, Shield, Globe, Layers, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Digital Architecture",
      icon: <Layers size={32} />,
      desc: "Engineering scalable system architectures with focus on performance and future-proof scalability.",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "High-End Web Dev",
      icon: <Code size={32} />,
      desc: "Crafting pixel-perfect, interactive web experiences using React, Next.js and cinematic animations.",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Cloud Ecosystems",
      icon: <Globe size={32} />,
      desc: "Deploying and managing complex cloud infrastructures on AWS, Azure, and Google Cloud.",
      color: "from-emerald-500/20 to-teal-500/20"
    },
    {
      title: "Mobile Mastery",
      icon: <Smartphone size={32} />,
      desc: "Building native-quality cross-platform applications that deliver seamless performance.",
      color: "from-orange-500/20 to-amber-500/20"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#020205] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm uppercase tracking-[0.4em] font-black text-primary mb-4">Our Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white leading-none">
              Elite <span className="text-zinc-500 italic">Capabilities.</span>
            </h3>
          </div>
          <p className="text-zinc-500 text-lg max-w-sm leading-relaxed">
            Delivering high-performance digital solutions that transcend traditional boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-premium rounded-[32px] p-8 border border-white/5 hover:border-primary/30 transition-all duration-500 relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 mb-8 border border-white/10 group-hover:scale-110">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-black text-white mb-4 group-hover:translate-x-2 transition-transform duration-500">{service.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 group-hover:text-zinc-200 transition-colors">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  Explore Depth <Zap size={12} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

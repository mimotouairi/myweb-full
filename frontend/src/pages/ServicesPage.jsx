import React, { useEffect } from 'react';
import Services from '../sections/Services';

const ServicesPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-20 bg-[#020205]">
            <Services />
            <div className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                    <div className="space-y-4">
                        <h4 className="text-primary font-black uppercase tracking-widest text-xs">Strategy</h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">Defining the digital blueprint through extensive research and visionary roadmap planning.</p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-secondary font-black uppercase tracking-widest text-xs">Execution</h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">High-velocity engineering utilizing the latest tech stacks for maximum performance and stability.</p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white font-black uppercase tracking-widest text-xs">Evolution</h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">Continuous optimization and monitoring to ensure your digital assets evolve with your scale.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;

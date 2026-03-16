import React, { useEffect } from 'react';
import About from '../sections/About';

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-20 bg-[#020205]">
            <About />
        </div>
    );
};

export default AboutPage;

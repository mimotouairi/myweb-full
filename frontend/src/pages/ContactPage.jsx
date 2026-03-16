import React, { useEffect } from 'react';
import Contact from '../sections/Contact';

const ContactPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-20 bg-[#020205]">
            <Contact />
        </div>
    );
};

export default ContactPage;

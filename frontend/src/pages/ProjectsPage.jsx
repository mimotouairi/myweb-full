import React, { useEffect } from 'react';
import Projects from '../sections/Projects';

const ProjectsPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-20 bg-[#020205]">
            <Projects />
        </div>
    );
};

export default ProjectsPage;

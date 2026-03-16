import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Trash2, Plus, LayoutDashboard } from 'lucide-react';

const Admin = () => {
    const [projects, setProjects] = useState([]);
    const [newProject, setNewProject] = useState({ title: '', description: '', tech: '', image: '' });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        const res = await axios.get('http://localhost:5000/api/projects');
        setProjects(res.data);
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        const projectData = { 
            ...newProject, 
            tech: newProject.tech.split(',').map(s => s.trim()) 
        };
        await axios.post('http://localhost:5000/api/projects', projectData);
        setNewProject({ title: '', description: '', tech: '', image: '' });
        fetchProjects();
    };

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:5000/api/projects/${id}`);
        fetchProjects();
    };

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="flex items-center space-x-4 mb-12">
                <LayoutDashboard className="text-primary" size={32} />
                <h1 className="text-4xl font-bold">Admin <span className="gradient-text">Dashboard</span></h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Form */}
                <div className="lg:col-span-1">
                    <form onSubmit={handleAdd} className="glass p-8 rounded-[32px] space-y-4 sticky top-32">
                        <h2 className="text-xl font-bold mb-4">Add New Project</h2>
                        <input value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} placeholder="Project Title" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary" required />
                        <textarea value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} placeholder="Description" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary resize-none" rows="3" required />
                        <input value={newProject.tech} onChange={e => setNewProject({...newProject, tech: e.target.value})} placeholder="Tech (comma separated)" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary" required />
                        <input value={newProject.image} onChange={e => setNewProject({...newProject, image: e.target.value})} placeholder="Image URL" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary" required />
                        <button type="submit" className="w-full btn-primary flex items-center justify-center">
                            <Plus size={18} className="mr-2" /> Create Project
                        </button>
                    </form>
                </div>

                {/* List */}
                <div className="lg:col-span-2 space-y-4">
                    {projects.map(proj => (
                        <div key={proj.id} className="glass p-6 rounded-2xl flex items-center justify-between group">
                            <div className="flex items-center space-x-6">
                                <img src={proj.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                                <div>
                                    <h3 className="font-bold">{proj.title}</h3>
                                    <p className="text-xs text-zinc-500">{proj.tech.join(' • ')}</p>
                                </div>
                            </div>
                            <button onClick={() => handleDelete(proj.id)} className="p-3 bg-red-500/10 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Admin;

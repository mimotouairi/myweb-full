import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import LoginSuccess from './pages/LoginSuccess';
import Admin from './pages/Admin';
import AuthPage from './pages/AuthPage';
import { Toaster } from 'react-hot-toast';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import ProfilePage from './pages/ProfilePage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import Services from './sections/Services';
import Blog from './sections/Blog';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const App = () => {
  return (
    <Router>
      <div className="relative min-h-screen">
        <Toaster 
          position="top-center" 
          reverseOrder={false}
          toastOptions={{
            duration: 5000,
            style: {
              background: 'rgba(24, 24, 27, 0.8)',
              color: '#fff',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '16px 24px',
              backdropFilter: 'blur(12px)',
              fontSize: '14px',
              fontWeight: '500',
              maxWidth: '450px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            },
            success: {
              iconTheme: {
                primary: '#3b82f6',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
        {/* Background Gradients */}
        <div className="fixed inset-0 -z-10 bg-background overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]" />
        </div>

        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <>
                <Navbar />
                <PageTransition>
                  <Hero />
                  <About />
                  <Services />
                  <Projects />
                  <Blog />
                  <Contact />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/about" element={
              <>
                <Navbar />
                <PageTransition>
                  <AboutPage />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/projects" element={
              <>
                <Navbar />
                <PageTransition>
                  <ProjectsPage />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/services" element={
              <>
                <Navbar />
                <PageTransition>
                  <ServicesPage />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/blog" element={
              <>
                <Navbar />
                <PageTransition>
                  <BlogPage />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/contact" element={
              <>
                <Navbar />
                <PageTransition>
                  <ContactPage />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/profile" element={
              <>
                <Navbar />
                <PageTransition>
                  <ProfilePage />
                </PageTransition>
                <Footer />
              </>
            } />
            <Route path="/loginn" element={<AuthPage mode="login" />} />
            <Route path="/regist" element={<AuthPage mode="register" />} />
            <Route path="/login-success" element={<LoginSuccess />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;

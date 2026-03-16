import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, ChevronDown, Menu, X, ShieldCheck, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkUser = () => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) setUser(JSON.parse(savedUser));
      else setUser(null);
    };
    checkUser();
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.error('Logged out successfully');
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4"
    >
      <div className="max-w-7xl mx-auto glass-premium rounded-2xl md:rounded-3xl px-6 md:px-8 py-3 flex items-center justify-between border border-white/10 relative">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3 md:space-x-4 group z-50">
          <div className="relative">
            <img src="/logo_fc.png" alt="FLIX CODER Logo" className="w-8 h-8 md:w-10 md:h-10 object-contain group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-2xl font-black tracking-tight text-white leading-none uppercase">FLIX <span className="text-secondary">CODER</span></span>
            <span className="hidden md:block text-[7px] uppercase tracking-[0.2em] font-bold text-zinc-500 group-hover:text-primary transition-colors">Innovative Solutions & Creative Development</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`hover:text-white transition-colors relative group ${location.pathname === link.path ? 'text-white' : ''}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          ))}
          
          <div className="flex items-center space-x-3 ml-4 border-l border-white/10 pl-6">
             {user ? (
               <div className="relative">
                 <button 
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10"
                 >
                   <div className="w-6 h-6 rounded-full overflow-hidden bg-primary/20 flex items-center justify-center text-[10px] text-primary font-bold border border-primary/30">
                     {user.picture ? (
                       <img src={user.picture} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                     ) : (
                       user.name.charAt(0).toUpperCase()
                     )}
                   </div>
                   <span className="text-[10px]">{user.name.split(' ')[0]}</span>
                   <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                 </button>

                 <AnimatePresence>
                   {isOpen && (
                     <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-56 glass-premium rounded-[24px] p-3 border border-white/10 shadow-2xl backdrop-blur-3xl overflow-hidden"
                     >
                       <div className="px-4 py-3 border-b border-white/5 mb-2">
                          <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Identity Confirmed</p>
                          <p className="text-white font-bold text-xs truncate">{user.name}</p>
                       </div>
                       <Link 
                        to="/profile"
                        onClick={() => setIsOpen(false)}
                        className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white"
                       >
                         <User size={14} className="text-primary" />
                         <span>Operator Profile</span>
                       </Link>
                       <button 
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-500/10 text-red-400 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-widest mt-1"
                       >
                         <LogOut size={14} />
                         <span>Terminal Exit</span>
                       </button>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             ) : (
               <div className="flex items-center space-x-6">
                 <Link to="/regist" className="text-[10px] font-black hover:text-primary transition-colors hover:scale-105 active:scale-95">RECRUIT</Link>
                 <Link to="/loginn" className="btn-primary-cinematic !py-2.5 !px-6 !text-[10px] !rounded-full shadow-lg hover:shadow-primary/20">LOGIN</Link>
               </div>
             )}
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center glass rounded-xl text-white transition-all active:scale-90 z-50"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-full left-0 right-0 mt-4 mx-2 md:hidden overflow-hidden glass-premium rounded-3xl border border-white/10 shadow-3xl z-40 p-6 backdrop-blur-3xl"
            >
              <div className="flex flex-col space-y-4">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                  <ShieldCheck size={16} className="text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Navigation Protocol</span>
                </div>
                
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path}
                    className={`text-lg font-black uppercase tracking-tighter transition-all flex items-center justify-between group ${location.pathname === link.path ? 'text-primary' : 'text-white'}`}
                  >
                    {link.name}
                    <Zap size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${location.pathname === link.path ? 'opacity-100' : ''}`} />
                  </Link>
                ))}

                <div className="pt-6 mt-2 border-t border-white/5 flex flex-col space-y-4">
                  {user ? (
                    <>
                      <Link 
                        to="/profile" 
                        className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/30">
                             {user.picture ? <img src={user.picture} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">{user.name[0]}</div>}
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Active Operator</p>
                            <p className="text-xs font-bold text-white">{user.name.split(' ')[0]}</p>
                          </div>
                        </div>
                        <User size={18} className="text-primary" />
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="w-full py-4 rounded-2xl bg-red-500/10 text-red-500 font-black uppercase tracking-widest text-[10px] border border-red-500/20 active:scale-95 transition-transform"
                      >
                        Terminate Session
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/regist" className="w-full py-4 text-center text-white font-black uppercase tracking-widest text-[10px] border border-white/10 rounded-2xl">Create Elite Account</Link>
                      <Link to="/loginn" className="w-full py-4 text-center bg-white text-black font-black uppercase tracking-widest text-[10px] rounded-2xl shadow-xl shadow-primary/10">Operator Login</Link>
                    </>
                  )}
                </div>
                
                <div className="pt-4 flex items-center justify-center space-x-2 grayscale opacity-40">
                  <ShieldCheck size={12} />
                  <span className="text-[8px] font-black uppercase tracking-widest">SSL Encrypted Channel</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;

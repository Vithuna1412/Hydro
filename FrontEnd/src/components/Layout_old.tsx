import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    Menu, X, LayoutDashboard, BrainCircuit,
    ShieldAlert, FileText, Droplets, Settings, User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [expanded, setExpanded] = useState(false);

    const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: BrainCircuit, label: "AI Research", path: "/ai-assistant" },
        { icon: ShieldAlert, label: "Risk Monitor", path: "/risk-analysis" },
    ];

    return (
        <div className="flex h-screen w-full overflow-hidden font-sans" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)' }}>

            {/* ── SIDEBAR - Premium design ── */}
            <motion.nav
                initial={{ width: 80 }}
                animate={{ width: expanded ? 300 : 80 }}
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full flex flex-col shrink-0 z-50 relative"
                style={{
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(250,249,255,0.95) 100%)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRight: '1.5px solid rgba(165, 180, 252, 0.2)',
                    boxShadow: '4px 0 30px rgba(99,102,241,0.08)',
                }}
            >
                {/* Brand Header - Enhanced */}
                <div className="h-24 flex items-center justify-center relative w-full px-4"
                    style={{ borderBottom: '1.5px solid rgba(165, 180, 252, 0.15)' }}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setExpanded(!expanded)}
                        className="p-3 rounded-xl transition-all"
                        style={{
                            color: 'var(--text-tertiary)',
                            ...(expanded ? { position: 'absolute', right: '20px' } : {}),
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99, 102, 241, 0.08)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                        {expanded ? <X size={22} /> : <Menu size={24} />}
                    </motion.button>

                    <AnimatePresence>
                        {expanded ? (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="absolute left-6 flex items-center gap-3 cursor-pointer group"
                                onClick={() => navigate('/')}
                            >
                                <motion.div 
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.6 }}
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl relative overflow-hidden"
                                    style={{ 
                                        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)', 
                                        boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.5)' 
                                    }}
                                >
                                    <Droplets size={22} color="white" strokeWidth={2.5} />
                                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                                </motion.div>
                                <div>
                                    <span className="font-black block"
                                        style={{ 
                                            color: 'var(--text-main)', 
                                            fontFamily: 'var(--font-display)', 
                                            fontSize: '1.125rem', 
                                            letterSpacing: '-0.02em', 
                                            lineHeight: '1' 
                                        }}>
                                        HydroSpatial
                                    </span>
                                    <span className="text-[0.65rem] font-bold uppercase tracking-widest block mt-0.5"
                                        style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                                        Intelligence
                                    </span>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                whileHover={{ rotate: 360, scale: 1.1 }}
                                transition={{ duration: 0.6 }}
                                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl cursor-pointer"
                                style={{ 
                                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)', 
                                    boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.5)' 
                                }}
                                onClick={() => navigate('/')}
                            >
                                <Droplets size={22} color="white" strokeWidth={2.5} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Navigation - Modern styling */}
                <div className="flex-1 px-4 space-y-2 py-8">
                    {menuItems.map(item => {
                        const isActive = location.pathname === item.path;
                        return (
                            <motion.button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full flex items-center px-4 py-3.5 rounded-2xl transition-all group relative overflow-hidden"
                                style={{
                                    background: isActive ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.08) 100%)' : 'transparent',
                                    border: isActive ? '1.5px solid rgba(99, 102, 241, 0.2)' : '1.5px solid transparent',
                                    color: isActive ? 'var(--primary)' : 'var(--text-tertiary)',
                                    boxShadow: isActive ? '0 4px 20px rgba(99, 102, 241, 0.12)' : 'none',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: isActive ? '700' : '600',
                                    letterSpacing: '-0.01em',
                                }}
                                onMouseEnter={e => {
                                    if (!isActive) {
                                        e.currentTarget.style.background = 'rgba(99, 102, 241, 0.05)';
                                        e.currentTarget.style.color = 'var(--primary)';
                                    }
                                }}
                                onMouseLeave={e => {
                                    if (!isActive) {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.color = 'var(--text-tertiary)';
                                    }
                                }}
                            >
                                {/* Active left indicator with gradient */}
                                {isActive && (
                                    <motion.div 
                                        layoutId="activeIndicator"
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 rounded-r-full"
                                        style={{ background: 'linear-gradient(180deg, #6366f1 0%, #8b5cf6 100%)' }}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}

                                <div className="flex justify-center shrink-0 w-7">
                                    <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                                </div>

                                <AnimatePresence mode="wait">
                                    {expanded && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            transition={{ duration: 0.2 }}
                                            className="ml-4 whitespace-nowrap"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>

                                {/* Hover glow effect */}
                                {isActive && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity" />
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                {/* Footer - Premium user card */}
                <div className="p-4" style={{ borderTop: '1.5px solid rgba(165, 180, 252, 0.15)' }}>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/terms')}
                        className="w-full flex items-center px-4 py-3 rounded-2xl transition-all mb-3 gap-3 group"
                        style={{ color: 'var(--text-tertiary)' }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(99, 102, 241, 0.05)';
                            e.currentTarget.style.color = 'var(--primary)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--text-tertiary)';
                        }}
                    >
                        <div className="flex justify-center shrink-0 w-7">
                            <FileText size={20} strokeWidth={2} />
                        </div>
                        <AnimatePresence>
                            {expanded && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-sm font-semibold"
                                >
                                    Terms & Conditions
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>

                    {/* Enhanced user card */}
                    <motion.div 
                        whileHover={{ scale: expanded ? 1.02 : 1 }}
                        className={`flex items-center p-3 rounded-2xl border transition-all cursor-pointer ${expanded ? 'gap-3' : 'justify-center'}`}
                        style={{
                            background: expanded ? 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(250,249,255,0.9) 100%)' : 'transparent',
                            border: expanded ? '1.5px solid rgba(99, 102, 241, 0.15)' : '1.5px solid transparent',
                            boxShadow: expanded ? '0 4px 20px rgba(99, 102, 241, 0.08)' : 'none',
                        }}
                    >
                        <motion.div 
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black shrink-0 text-sm shadow-lg relative overflow-hidden"
                            style={{ 
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', 
                                boxShadow: '0 8px 20px -5px rgba(99, 102, 241, 0.4)' 
                            }}
                        >
                            <User size={20} strokeWidth={2.5} />
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                        </motion.div>
                        <AnimatePresence>
                            {expanded && (
                                <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: 'auto' }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="flex-1 overflow-hidden"
                                >
                                    <div 
                                        className="font-bold truncate" 
                                        style={{ 
                                            color: 'var(--text-main)', 
                                            fontFamily: 'var(--font-display)', 
                                            fontSize: '0.9375rem', 
                                            letterSpacing: '-0.01em' 
                                        }}
                                    >
                                        Martin K.
                                    </div>
                                    <div 
                                        className="text-xs font-semibold uppercase tracking-wider truncate mt-0.5" 
                                        style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}
                                    >
                                        Admin
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        {expanded && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <Settings size={18} className="text-indigo-400" />
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </motion.nav>

            {/* ── MAIN CONTENT ── */}
            <main className="flex-1 overflow-hidden relative">
                <div className="h-full overflow-y-auto overflow-x-hidden scroll-smooth"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: 'rgba(99, 102, 241, 0.2) transparent',
                    }}>
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default Layout;

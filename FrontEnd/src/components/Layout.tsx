import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    Menu, X, LayoutDashboard, BrainCircuit,
    ShieldAlert, FileText, Droplets, Settings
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
        <div className="flex h-screen w-full overflow-hidden font-sans bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50">

            {/* Sidebar - Premium Professional Design */}
            <motion.nav
                initial={{ width: 72 }}
                animate={{ width: expanded ? 256 : 72 }}
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="h-full flex flex-col shrink-0 z-50 sidebar-bg shadow-lg"
                style={{ borderRight: '1.5px solid var(--border-main)' }}
            >
                {/* Header */}
                <div className="h-16 flex items-center justify-center px-4" style={{ borderBottom: '1.5px solid var(--border-main)' }}>
                    <AnimatePresence mode="wait">
                        {expanded ? (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="flex items-center gap-3 cursor-pointer"
                                onClick={() => navigate('/')}
                            >
                                <motion.div 
                                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{ background: 'var(--gradient-main)' }}
                                    whileHover={{ scale: 1.05, rotate: 5 }}
                                >
                                    <Droplets size={18} color="white" strokeWidth={2.5} />
                                </motion.div>
                                <span className="font-black text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-dark)' }}>
                                    HydroSpatial
                                </span>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer flex-shrink-0"
                                style={{ background: 'var(--gradient-main)' }}
                                whileHover={{ scale: 1.1 }}
                                onClick={() => navigate('/')}
                            >
                                <Droplets size={18} color="white" strokeWidth={2.5} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Navigation */}
                <div className="flex-1 px-3 space-y-1 py-6">
                    {menuItems.map(item => {
                        const isActive = location.pathname === item.path;
                        return (
                            <motion.button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                whileHover={{ x: 2 }}
                                className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-all font-semibold text-sm ${
                                    isActive
                                        ? 'sidebar-item-active'
                                        : 'sidebar-item'
                                }`}
                            >
                                <div className="flex justify-center shrink-0 w-6">
                                    <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                                </div>
                                <AnimatePresence>
                                    {expanded && (
                                        <motion.span
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: 'auto' }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="ml-3 whitespace-nowrap"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        );
                    })}
                </div>

                {/* Footer */}
                <div className="p-3" style={{ borderTop: '1.5px solid var(--border-main)' }}>
                    <motion.button
                        onClick={() => navigate('/terms')}
                        whileHover={{ x: 2 }}
                        className="w-full flex items-center px-3 py-2.5 rounded-lg sidebar-item transition-all font-semibold text-sm"
                    >
                        <div className="flex justify-center shrink-0 w-6">
                            <FileText size={18} strokeWidth={2} />
                        </div>
                        <AnimatePresence>
                            {expanded && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="ml-3"
                                >
                                    Terms
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>

                    {/* User Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-3 flex items-center p-2.5 rounded-lg tech-panel ${expanded ? 'gap-3' : 'justify-center'}`}
                    >
                        <motion.div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0"
                            style={{ background: 'var(--gradient-secondary)' }}
                            whileHover={{ scale: 1.1 }}
                        >
                            MK
                        </motion.div>
                        <AnimatePresence>
                            {expanded && (
                                <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: 'auto' }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="flex-1 min-w-0"
                                >
                                    <div className="font-semibold text-sm" style={{ color: 'var(--text-main)' }}>
                                        Martin K.
                                    </div>
                                    <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                        Administrator
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </motion.nav>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default Layout;

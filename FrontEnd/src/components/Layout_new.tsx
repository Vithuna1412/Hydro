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
        <div className="flex h-screen w-full overflow-hidden font-sans bg-slate-50">

            {/* Sidebar - Clean Professional Design */}
            <motion.nav
                initial={{ width: 72 }}
                animate={{ width: expanded ? 256 : 72 }}
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="h-full flex flex-col shrink-0 z-50 bg-white border-r border-slate-200"
            >
                {/* Header */}
                <div className="h-16 flex items-center justify-center px-4 border-b border-slate-200">
                    <AnimatePresence mode="wait">
                        {expanded ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-3 cursor-pointer"
                                onClick={() => navigate('/')}
                            >
                                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                                    <Droplets size={18} color="white" strokeWidth={2.5} />
                                </div>
                                <span className="font-bold text-slate-900" style={{ fontFamily: 'var(--font-display)' }}>
                                    HydroSpatial
                                </span>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center cursor-pointer"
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
                                className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-all ${
                                    isActive
                                        ? 'bg-blue-50 text-blue-600 font-semibold'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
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
                                            className="ml-3 whitespace-nowrap text-sm"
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
                <div className="p-3 border-t border-slate-200">
                    <motion.button
                        onClick={() => navigate('/terms')}
                        whileHover={{ x: 2 }}
                        className="w-full flex items-center px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all"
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
                                    className="ml-3 text-sm font-medium"
                                >
                                    Terms
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>

                    {/* User Card */}
                    <div className={`mt-3 flex items-center p-2.5 rounded-lg border border-slate-200 bg-slate-50 ${expanded ? 'gap-3' : 'justify-center'}`}>
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                            MK
                        </div>
                        <AnimatePresence>
                            {expanded && (
                                <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: 'auto' }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="flex-1 min-w-0"
                                >
                                    <div className="font-semibold text-sm text-slate-900 truncate">
                                        Martin K.
                                    </div>
                                    <div className="text-xs text-slate-600 truncate">
                                        Administrator
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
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

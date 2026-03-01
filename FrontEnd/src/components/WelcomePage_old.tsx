import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, BarChart3, Globe, Droplets, Sparkles, TrendingUp, CheckCircle2, Zap } from "lucide-react";
import { motion } from "framer-motion";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans"
      style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0f9ff 100%)' }}>

      {/* Enhanced animated background with gradient mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Main gradient orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-15%] left-[-5%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 65%)' }} 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.12, 0.22, 0.12],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-15%] right-[-5%] w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 65%)' }} 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, 30, 0],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[30%] right-[15%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }} 
        />
        {/* Additional accent orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.4, 1],
            opacity: [0.05, 0.12, 0.05],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-[50%] left-[10%] w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)' }} 
        />
        {/* Grid overlay for depth */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.1) 1px, transparent 1px)', backgroundSize: '100px 100px' }} 
        />
      </div>

      {/* NAVBAR - Elevated glassmorphism design */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full z-50"
        style={{
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(165, 180, 252, 0.2)',
          background: 'rgba(255,255,255,0.85)',
          boxShadow: '0 4px 30px rgba(99,102,241,0.08), 0 0 0 1px rgba(255,255,255,0.5)',
        }}>
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-xl relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)', boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.5)' }}>
              <Droplets size={20} color="white" strokeWidth={2.5} />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </motion.div>
            <div>
              <span className="font-bold block"
                style={{ color: 'var(--text-main)', fontFamily: 'var(--font-display)', fontSize: '1.25rem', letterSpacing: '-0.02em', lineHeight: '1' }}>
                HydroSpatial
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                Intelligence Platform
              </span>
            </div>
          </div>
          <div className="flex items-center gap-8" style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: '500', color: 'var(--text-secondary)' }}>
            <a href="#solutions" className="hover:opacity-70 transition-all flex items-center gap-1.5 group">
              Solutions
              <span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#features" className="hover:opacity-70 transition-all flex items-center gap-1.5 group">
              Features
              <span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#data" className="hover:opacity-70 transition-all flex items-center gap-1.5 group">
              Data Insights
              <span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              className="px-6 py-2.5 rounded-xl font-semibold text-white text-sm flex items-center gap-2 relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                boxShadow: '0 4px 20px -2px rgba(99, 102, 241, 0.3)',
              }}
            >
              <span className="relative z-10">Launch Dashboard</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-500" />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* HERO - Enhanced with modern typography and premium animations */}
      <div className="pt-44 pb-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-10">

          {/* Status badge with shimmer effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(56, 189, 248, 0.1) 100%)',
              border: '1.5px solid rgba(16, 185, 129, 0.3)',
              color: '#059669',
              boxShadow: '0 4px 20px rgba(16, 185, 129, 0.15)',
            }}
          >
            <motion.span 
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-500" 
            />
            <span className="relative z-10">All Systems Operational</span>
            <CheckCircle2 size={14} className="relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 translate-x-[-100%] animate-shimmer" />
          </motion.div>

          {/* Main headline with gradient and modern spacing */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="relative"
            style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: 'clamp(3.5rem, 9vw, 6.5rem)', 
              lineHeight: '1.05',
              letterSpacing: '-0.03em',
              fontWeight: '800',
            }}
          >
            <span style={{ color: 'var(--text-main)' }}>
              Next-Generation
            </span>
            <br />
            <span className="relative inline-block mt-2">
              <span 
                className="bg-clip-text text-transparent" 
                style={{ 
                  backgroundImage: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 40%, #ec4899 80%, #f97316 100%)',
                  backgroundSize: '200% auto',
                }}
              >
                Water Intelligence
              </span>
              {/* Sparkle decoration */}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-8"
              >
                <Sparkles size={32} className="text-violet-400 opacity-60" />
              </motion.div>
            </span>
          </motion.h1>

          {/* Enhanced subtitle with better readability */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto leading-relaxed"
            style={{ 
              color: 'var(--text-secondary)', 
              fontFamily: 'var(--font-body)', 
              fontSize: '1.125rem', 
              lineHeight: '1.8',
              fontWeight: '400',
            }}
          >
            Enterprise-grade hydrological monitoring platform powered by AI-driven analytics.
            <br />
            <span style={{ color: 'var(--text-tertiary)', fontWeight: '600' }}>
              Deployed across 400+ districts • Processing 2M+ real-time data points
            </span>
          </motion.p>

          {/* CTA buttons with enhanced design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 50px -10px rgba(99, 102, 241, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              className="px-10 py-4 rounded-2xl text-base font-bold flex items-center gap-3 group relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
                color: 'white',
                boxShadow: '0 10px 40px -5px rgba(99, 102, 241, 0.4), 0 0 0 1px rgba(255,255,255,0.2) inset',
              }}
            >
              <span className="relative z-10">Launch Platform</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
                animate={{ x: ['-200%', '200%'] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
              />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03, borderColor: 'var(--primary)' }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 rounded-2xl text-base font-bold flex items-center gap-2 group transition-all"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                border: '2px solid var(--border-main)',
                color: 'var(--text-main)',
                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.1)',
              }}
            >
              View Documentation
              <Zap size={18} className="group-hover:rotate-12 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Enhanced stats with premium styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex items-center justify-center gap-12 pt-12"
          >
            {[
              { value: '400+', label: 'Active Districts', icon: Globe },
              { value: '2M+', label: 'Data Points/Day', icon: TrendingUp },
              { value: '99.9%', label: 'System Uptime', icon: CheckCircle2 },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                className="text-center group cursor-default"
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon size={18} className="text-indigo-500 opacity-70" />
                  <div 
                    className="font-black tracking-tight bg-clip-text text-transparent"
                    style={{ 
                      fontSize: '2.25rem',
                      backgroundImage: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      lineHeight: '1',
                    }}
                  >
                    {stat.value}
                  </div>
                </div>
                <div 
                  className="text-xs font-bold uppercase tracking-wider" 
                  style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* FEATURES - Premium card design with enhanced interactions */}
      <div className="max-w-7xl mx-auto px-6 pb-40 relative z-10" id="features">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 
            className="font-black tracking-tight"
            style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              color: 'var(--text-main)',
              letterSpacing: '-0.02em',
            }}
          >
            Engineered for{' '}
            <span className="bg-clip-text text-transparent" 
              style={{ backgroundImage: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' }}>
              Excellence
            </span>
          </h2>
          <p 
            className="max-w-2xl mx-auto"
            style={{ 
              color: 'var(--text-secondary)', 
              fontSize: '1.0625rem',
              fontFamily: 'var(--font-body)',
              lineHeight: '1.7',
            }}
          >
            Advanced capabilities that transform raw hydrological data into actionable intelligence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={Globe}
            title="Global Intelligence"
            desc="Integrate high-resolution satellite imagery with real-time ground sensors for comprehensive spatial analysis and trend detection."
            gradient="from-blue-500 to-cyan-500"
            delay={0.1}
          />
          <FeatureCard
            icon={BarChart3}
            title="AI Forecasting"
            desc="Machine learning models predict rainfall patterns, groundwater recharge rates, and extraction trends with 95%+ accuracy."
            gradient="from-violet-500 to-purple-500"
            delay={0.2}
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Compliance Engine"
            desc="Automated regulatory reporting and safety audit trails ensure full compliance with environmental protection standards."
            gradient="from-emerald-500 to-teal-500"
            delay={0.3}
          />
        </div>
      </div>

    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, gradient, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay + 0.6, duration: 0.6, ease: "easeOut" }}
    whileHover={{ y: -8, transition: { duration: 0.2 } }}
    className="p-8 rounded-3xl border group cursor-default relative overflow-hidden"
    style={{
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(20px)',
      border: '1.5px solid var(--border-main)',
      boxShadow: '0 4px 20px rgba(99, 102, 241, 0.08)',
    }}
  >
    {/* Gradient overlay on hover */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
      style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }} 
    />
    
    {/* Icon container with modern styling */}
    <motion.div 
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ duration: 0.3 }}
      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-xl relative overflow-hidden bg-gradient-to-br ${gradient}`}
      style={{ boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.3)' }}
    >
      <Icon size={28} color="white" strokeWidth={2} className="relative z-10" />
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
    </motion.div>

    {/* Content */}
    <h3 
      className="font-bold mb-3 group-hover:text-indigo-600 transition-colors" 
      style={{ 
        color: 'var(--text-main)', 
        fontSize: '1.375rem',
        fontFamily: 'var(--font-display)',
        letterSpacing: '-0.01em',
      }}
    >
      {title}
    </h3>
    <p 
      className="leading-relaxed" 
      style={{ 
        color: 'var(--text-secondary)', 
        fontSize: '0.9375rem',
        fontFamily: 'var(--font-body)',
        lineHeight: '1.7',
      }}
    >
      {desc}
    </p>

    {/* Bottom accent bar */}
    <motion.div 
      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
      initial={{ scaleX: 0 }}
      whileHover={{ scaleX: 1 }}
      transition={{ duration: 0.3 }}
    />
  </motion.div>
);

export default WelcomePage;
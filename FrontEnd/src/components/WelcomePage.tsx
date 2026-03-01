import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, BarChart3, Globe, Droplets, CheckCircle2, TrendingUp, Database, Zap } from "lucide-react";
import { motion } from "framer-motion";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans" style={{ background: 'var(--bg-main)' }}>

      {/* Premium Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Mesh gradient blobs */}
        <motion.div 
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)' }}
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-[50%] left-[50%] w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, var(--tertiary) 0%, transparent 70%)', transform: 'translate(-50%, -50%)' }}
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      {/* Premium Navigation Bar */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 w-full z-50 glass-panel"
        style={{ background: 'var(--glass-bg)', borderBottom: '1.5px solid var(--border-main)', boxShadow: 'var(--shadow-sm)' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.02 }}
          >
            <motion.div 
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--gradient-main)', boxShadow: 'var(--shadow-primary)' }}
              whileHover={{ scale: 1.08, rotate: 5 }}
            >
              <Droplets size={20} color="white" strokeWidth={2.5} />
            </motion.div>
            <span className="font-black text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-dark)', letterSpacing: '-0.02em' }}>
              HydroSpatial
            </span>
          </motion.div>
          <div className="flex items-center gap-8 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
            <a href="#solutions" className="hover:transition-colors" style={{ '--hover-color': 'var(--text-main)' } as any}>Solutions</a>
            <a href="#features" className="hover:transition-colors">Features</a>
            <a href="#about" className="hover:transition-colors">About</a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              className="btn-primary"
            >
              Dashboard
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section - Premium & Modern */}
      <div className="pt-32 pb-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: 'var(--primary-light)', border: '1.5px solid var(--primary)' }}
          >
            <CheckCircle2 size={16} style={{ color: 'var(--primary)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--primary-dark)' }}>
              System Operational - 99.9% Uptime
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-display"
            style={{ color: 'var(--text-main)' }}
          >
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="block"
            >
              Advanced Water Resource
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="block gradient-text"
            >
              Intelligence Platform
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-section-title max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', fontWeight: '400' }}
          >
            Enterprise-grade hydrological monitoring and predictive analytics. 
            Real-time insights for sustainable water management across 400+ districts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              className="btn-primary flex items-center gap-2 px-8 py-3"
              style={{ boxShadow: 'var(--shadow-primary)' }}
            >
              Get Started
              <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="btn-ghost px-8 py-3"
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Premium Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto"
          >
            {[
              { value: '400+', label: 'Active Districts', icon: Globe },
              { value: '2M+', label: 'Data Points Daily', icon: Database },
              { value: '99.9%', label: 'System Uptime', icon: TrendingUp },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                className="text-center tech-panel p-6"
                whileHover={{ y: -4 }}
              >
                <motion.div 
                  className="flex items-center justify-center w-12 h-12 rounded-lg mx-auto mb-3"
                  style={{ background: 'var(--primary-light)' }}
                  whileHover={{ scale: 1.1 }}
                >
                  <stat.icon size={20} style={{ color: 'var(--primary)' }} />
                </motion.div>
                <div className="text-3xl font-black" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)' }}>
                  {stat.value}
                </div>
                <div className="text-sm font-semibold mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Features Section - Premium Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-24 relative z-10" id="features">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-section-title" style={{ color: 'var(--text-main)' }}>
            Comprehensive Water Management
          </h2>
          <p className="text-body mt-4 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Advanced tools and analytics for complete hydrological oversight
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={Globe}
            title="Spatial Intelligence"
            desc="High-resolution satellite integration with ground sensor networks for comprehensive spatial analysis and monitoring."
            accentColor="var(--primary)"
            delay={0.1}
          />
          <FeatureCard
            icon={BarChart3}
            title="Predictive Analytics"
            desc="AI-powered forecasting models for rainfall, recharge rates, and extraction patterns with 95%+ accuracy."
            accentColor="var(--secondary)"
            delay={0.2}
          />
          <FeatureCard
            icon={Zap}
            title="Real-Time Monitoring"
            desc="Live data streaming and instant alerts for anomalies, helping you respond quickly to critical changes."
            accentColor="var(--accent)"
            delay={0.3}
          />
        </div>
      </div>

    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, accentColor, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay + 0.5 }}
    whileHover={{ y: -8 }}
    className="tech-panel p-8"
  >
    <motion.div 
      className="w-14 h-14 rounded-lg flex items-center justify-center mb-6"
      style={{ background: `${accentColor}15` }}
      whileHover={{ scale: 1.12, rotate: 5 }}
    >
      <Icon size={28} style={{ color: accentColor }} strokeWidth={1.8} />
    </motion.div>
    <h3 className="text-card-title mb-3" style={{ color: 'var(--text-main)' }}>
      {title}
    </h3>
    <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
      {desc}
    </p>
  </motion.div>
);

export default WelcomePage;

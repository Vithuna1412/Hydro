import { useState, useEffect } from 'react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import {
  CloudRain, Droplets, Zap, Sun, Filter, Download,
  ArrowUpRight, ArrowDownRight, TrendingUp, Activity, Waves
} from 'lucide-react';
import { motion } from 'framer-motion';

interface TechStatProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: any;
  trend?: number;
  data?: number[];
  accentColor: string;
  glowColor: string;
}

const Sparkline = ({ data, color }: { data: number[], color: string }) => (
  <div className="h-12 w-28">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data.map((val, i) => ({ i, val }))}>
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="val" stroke={color} fill={`url(#gradient-${color})`} strokeWidth={2.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const TechStat = ({ title, value, unit, icon: Icon, trend, data, accentColor, glowColor }: TechStatProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -6, transition: { duration: 0.2 } }}
    className="p-6 flex flex-col justify-between rounded-2xl border group cursor-default relative overflow-hidden"
    style={{
      background: 'linear-gradient(145deg, #ffffff 0%, #fafbff 100%)',
      border: '1.5px solid var(--border-main)',
      boxShadow: '0 2px 12px rgba(99, 102, 241, 0.06)',
    }}
  >
    {/* Gradient overlay on hover */}
    <div 
      className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
      style={{ background: `linear-gradient(135deg, ${accentColor}20 0%, transparent 100%)` }}
    />

    <div className="flex justify-between items-start mb-4 relative z-10">
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="p-3 rounded-xl relative overflow-hidden"
        style={{ background: `${accentColor}15` }}
      >
        <Icon size={22} style={{ color: accentColor }} strokeWidth={2.5} />
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-30 transition-opacity" />
      </motion.div>
      {data && (
        <Sparkline data={data} color={trend && trend > 0 ? '#10b981' : '#f43f5e'} />
      )}
    </div>

    <div className="relative z-10">
      <div className="flex items-baseline gap-2 mb-2">
        <div 
          className="text-3xl font-black tracking-tight" 
          style={{ color: 'var(--text-main)', fontFamily: 'var(--font-display)' }}
        >
          {value}
        </div>
        <span 
          className="text-sm font-semibold uppercase tracking-wide" 
          style={{ color: 'var(--text-tertiary)' }}
        >
          {unit}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div 
          className="text-xs font-bold uppercase tracking-wider" 
          style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
        >
          {title}
        </div>
        {trend !== undefined && trend !== 0 && (
          <div 
            className={`flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full ${
              trend > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
            }`}
          >
            {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [data] = useState({ rainfall: 1240, recharge: 8500, extraction: 6200 });

  const chartData = [
    { name: 'Jan', value: 400 }, { name: 'Feb', value: 300 }, { name: 'Mar', value: 200 },
    { name: 'Apr', value: 278 }, { name: 'May', value: 189 }, { name: 'Jun', value: 239 },
    { name: 'Jul', value: 349 }, { name: 'Aug', value: 400 }, { name: 'Sep', value: 450 },
    { name: 'Oct', value: 380 }, { name: 'Nov', value: 300 }, { name: 'Dec', value: 250 },
  ];

  const stats = [
    {
      title: 'Extraction', value: (data.extraction / 1000).toFixed(1), unit: 'k Ham',
      icon: Droplets, trend: 2.4, data: [10, 15, 13, 17, 18, 20, 19, 22],
      accentColor: '#6366f1', glowColor: '#6366f1',
    },
    {
      title: 'Rainfall', value: data.rainfall, unit: 'mm/yr',
      icon: CloudRain, trend: -1.2, data: [50, 40, 35, 45, 30, 25, 30, 28],
      accentColor: '#38bdf8', glowColor: '#38bdf8',
    },
    {
      title: 'Recharge', value: (data.recharge / 1000).toFixed(1), unit: 'k Ham',
      icon: Zap, trend: 5.8, data: [60, 65, 62, 70, 75, 78, 80, 85],
      accentColor: '#8b5cf6', glowColor: '#8b5cf6',
    },
    {
      title: 'Avg Temp', value: '28', unit: '°C',
      icon: Sun, trend: 0.5, data: [22, 24, 26, 28, 29, 28, 27, 28],
      accentColor: '#f59e0b', glowColor: '#f59e0b',
    },
  ];

  const consumptionBars = [
    { label: 'Agriculture', val: 85, color: '#6366f1' },
    { label: 'Domestic', val: 10, color: '#38bdf8' },
    { label: 'Industry', val: 5, color: '#8b5cf6' },
  ];

  return (
    <div className="p-8 w-full max-w-[1600px] mx-auto">

      {/* HEADER - Modern and refined */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6"
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ 
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                boxShadow: '0 8px 20px -5px rgba(99, 102, 241, 0.4)',
              }}
            >
              <Waves size={20} color="white" strokeWidth={2.5} />
            </motion.div>
            <h1 
              className="text-4xl font-black tracking-tight"
              style={{ 
                color: 'var(--text-main)', 
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
              }}
            >
              Hydrological Command Center
            </h1>
          </div>
          <div className="flex items-center gap-3 ml-1">
            <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
              <motion.span 
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-emerald-500" 
              />
              Live Sensor Network
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide"
              style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
              Real-Time
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.03, borderColor: 'var(--primary)' }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all"
            style={{
              background: 'white',
              border: '1.5px solid var(--border-main)',
              color: 'var(--text-secondary)',
              boxShadow: '0 2px 8px rgba(99, 102, 241, 0.06)',
            }}
          >
            <Filter size={16} />
            Filter Data
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-2.5 rounded-xl text-sm font-bold text-white flex items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 4px 20px -2px rgba(99, 102, 241, 0.3)',
            }}
          >
            <Download size={16} />
            Export Report
          </motion.button>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">

        {/* STAT CARDS - Enhanced grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <TechStat {...s} />
            </motion.div>
          ))}
        </div>

        {/* CHARTS - Premium visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Area Chart - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ boxShadow: '0 12px 40px rgba(99, 102, 241, 0.12)' }}
            className="lg:col-span-2 rounded-3xl border p-7 flex flex-col h-[420px] relative overflow-hidden group"
            style={{
              background: 'linear-gradient(145deg, #ffffff 0%, #fafbff 100%)',
              border: '1.5px solid var(--border-main)',
              boxShadow: '0 4px 20px rgba(99, 102, 241, 0.08)',
            }}
          >
            {/* Accent gradient on hover */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex justify-between items-center mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Activity size={20} className="text-indigo-500" />
                  <h3 
                    className="text-lg font-black tracking-tight" 
                    style={{ color: 'var(--text-main)', fontFamily: 'var(--font-display)' }}
                  >
                    Groundwater Levels
                  </h3>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                  Annual Trend Analysis
                </p>
              </div>
              <div className="flex gap-1 rounded-xl p-1"
                style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
                {['1D', '1W', '1M', '1Y'].map((t, i) => (
                  <button
                    key={t}
                    className="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                    style={i === 2
                      ? { background: 'white', color: 'var(--primary)', boxShadow: 'var(--shadow-xs)' }
                      : { color: 'var(--text-tertiary)' }
                    }
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorViolet" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gridLines" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e0e7ff" />
                      <stop offset="100%" stopColor="#f5f3ff" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" vertical={false} />
                  <XAxis dataKey="name" stroke="#a5b4fc" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#a5b4fc" fontSize={11} tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #c7d2fe',
                      borderRadius: '12px',
                      boxShadow: '0 10px 30px -5px rgba(99,102,241,0.15)',
                      color: '#1e1b4b',
                      fontWeight: 600,
                      fontSize: '13px',
                    }}
                    labelStyle={{ color: '#818cf8', fontSize: '11px', marginBottom: '4px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#6366f1"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorViolet)"
                    activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Extraction Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border p-6 flex flex-col h-[400px]"
            style={{
              background: 'white',
              border: '1px solid var(--border-main)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <h3 className="text-base font-bold mb-6 flex items-center gap-2"
              style={{ color: 'var(--text-main)', fontFamily: 'Plus Jakarta Sans' }}>
              <TrendingUp size={18} style={{ color: 'var(--primary)' }} />
              Extraction Metrics
            </h3>
            <div className="flex-1 flex flex-col justify-center gap-7">
              {consumptionBars.map(m => (
                <div key={m.label} className="group cursor-default">
                  <div className="flex justify-between text-xs mb-2 font-medium">
                    <span style={{ color: 'var(--text-secondary)' }}>{m.label}</span>
                    <span className="font-bold" style={{ color: m.color }}>{m.val}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ background: 'var(--bg-hover)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.val}%` }}
                      transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${m.color} 0%, ${m.color}99 100%)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              className="mt-6 w-full py-3 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: 'var(--gradient-soft)',
                border: '1px solid var(--border-main)',
                color: 'var(--primary)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--gradient-main)';
                (e.currentTarget as HTMLElement).style.color = 'white';
                (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-violet)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--gradient-soft)';
                (e.currentTarget as HTMLElement).style.color = 'var(--primary)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              View Detailed Report
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
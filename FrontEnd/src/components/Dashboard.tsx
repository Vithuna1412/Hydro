import { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
  CloudRain, Droplets, Zap, Sun, Filter, Download,
  ArrowUpRight, ArrowDownRight, Activity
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
}

const Sparkline = ({ data, color }: { data: number[], color: string }) => (
  <div className="h-10 w-20">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data.map((val, i) => ({ i, val }))}>
        <Line type="monotone" dataKey="val" stroke={color} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const TechStat = ({ title, value, unit, icon: Icon, trend, data, accentColor }: TechStatProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -6, transition: { duration: 0.2 } }}
    className="tech-panel p-6"
    style={{ boxShadow: 'var(--shadow-sm)' }}
  >
    <div className="flex justify-between items-start mb-4">
      <motion.div 
        whileHover={{ scale: 1.12, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className="p-2.5 rounded-lg" 
        style={{ background: `${accentColor}20` }}
      >
        <Icon size={22} style={{ color: accentColor }} strokeWidth={2} />
      </motion.div>
      {data && <Sparkline data={data} color={trend && trend > 0 ? 'var(--success)' : 'var(--error)'} />}
    </div>
    <div>
      <div className="flex items-baseline gap-2 mb-1">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-2xl font-black"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)' }}
        >
          {value}
        </motion.div>
        {unit && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm font-semibold"
            style={{ color: 'var(--text-tertiary)' }}
          >
            {unit}
          </motion.span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: 'var(--text-secondary)' }}
        >
          {title}
        </motion.div>
        {trend !== undefined && trend !== 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className={`flex items-center gap-0.5 text-xs font-bold`}
            style={{ color: trend > 0 ? 'var(--success)' : 'var(--error)' }}
          >
            {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(trend)}%
          </motion.div>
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
      title: 'Water Extraction', value: (data.extraction / 1000).toFixed(1), unit: 'k Ham',
      icon: Droplets, trend: 2.4, data: [10, 15, 13, 17, 18, 20, 19, 22],
      accentColor: 'var(--primary)',
    },
    {
      title: 'Annual Rainfall', value: data.rainfall, unit: 'mm',
      icon: CloudRain, trend: -1.2, data: [50, 40, 35, 45, 30, 25, 30, 28],
      accentColor: 'var(--secondary)',
    },
    {
      title: 'Recharge Rate', value: (data.recharge / 1000).toFixed(1), unit: 'k Ham',
      icon: Zap, trend: 5.8, data: [60, 65, 62, 70, 75, 78, 80, 85],
      accentColor: 'var(--success)',
    },
    {
      title: 'Temperature', value: '28', unit: '°C',
      icon: Sun, trend: 0.5, data: [22, 24, 26, 28, 29, 28, 27, 28],
      accentColor: 'var(--warning)',
    },
  ];

  const consumptionBars = [
    { label: 'Agriculture', val: 85, color: 'var(--primary)' },
    { label: 'Domestic', val: 10, color: 'var(--secondary)' },
    { label: 'Industry', val: 5, color: 'var(--accent)' },
  ];

  return (
    <div className="p-8 w-full max-w-[1600px] mx-auto" style={{ background: 'var(--bg-main)' }}>

      {/* Header - Premium Modern Design */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4"
      >
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-section-title mb-1"
            style={{ color: 'var(--text-main)' }}
          >
            Water Resources Dashboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm flex items-center gap-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            <motion.span 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ background: 'var(--success)' }}
            />
            Live sensor data stream - Updated every 5 minutes
          </motion.p>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-ghost flex items-center gap-2"
          >
            <Filter size={16} />
            Filter
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary flex items-center gap-2"
          >
            <Download size={16} />
            Export Report
          </motion.button>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">

        {/* Stat Cards - Premium Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <TechStat {...s} />
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Area Chart - Premium Styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 tech-panel p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <motion.div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'var(--primary-light)' }}
                  >
                    <Activity size={18} style={{ color: 'var(--primary)' }} />
                  </motion.div>
                  <h3 className="text-card-title" style={{ color: 'var(--text-main)' }}>
                    Groundwater Levels
                  </h3>
                </div>
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Annual trend analysis</p>
              </div>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-main)" />
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                  <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1.5px solid var(--border-main)',
                      borderRadius: '12px',
                      boxShadow: 'var(--shadow-lg)'
                    }}
                  />
                  <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2.5} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Consumption Breakdown - Premium Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="tech-panel p-6"
          >
            <h3 className="text-card-title mb-6" style={{ color: 'var(--text-main)' }}>
              Water Consumption
            </h3>
            <div className="space-y-6">
              {consumptionBars.map((item, idx) => (
                <motion.div key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + idx * 0.1 }}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{item.val}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-main)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.val}%` }}
                      transition={{ delay: 0.6 + idx * 0.1, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ background: item.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;

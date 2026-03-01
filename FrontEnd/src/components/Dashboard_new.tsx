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
    whileHover={{ y: -2, transition: { duration: 0.2 } }}
    className="p-6 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-2.5 rounded-lg" style={{ background: `${accentColor}15` }}>
        <Icon size={20} style={{ color: accentColor }} strokeWidth={2} />
      </div>
      {data && <Sparkline data={data} color={trend && trend > 0 ? '#10b981' : '#ef4444'} />}
    </div>
    <div>
      <div className="flex items-baseline gap-2 mb-1">
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        {unit && <span className="text-sm text-slate-500 font-medium">{unit}</span>}
      </div>
      <div className="flex items-center gap-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          {title}
        </div>
        {trend !== undefined && trend !== 0 && (
          <div className={`flex items-center gap-0.5 text-xs font-bold ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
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
      title: 'Water Extraction', value: (data.extraction / 1000).toFixed(1), unit: 'k Ham',
      icon: Droplets, trend: 2.4, data: [10, 15, 13, 17, 18, 20, 19, 22],
      accentColor: '#2563eb',
    },
    {
      title: 'Annual Rainfall', value: data.rainfall, unit: 'mm',
      icon: CloudRain, trend: -1.2, data: [50, 40, 35, 45, 30, 25, 30, 28],
      accentColor: '#0ea5e9',
    },
    {
      title: 'Recharge Rate', value: (data.recharge / 1000).toFixed(1), unit: 'k Ham',
      icon: Zap, trend: 5.8, data: [60, 65, 62, 70, 75, 78, 80, 85],
      accentColor: '#10b981',
    },
    {
      title: 'Temperature', value: '28', unit: '°C',
      icon: Sun, trend: 0.5, data: [22, 24, 26, 28, 29, 28, 27, 28],
      accentColor: '#f59e0b',
    },
  ];

  const consumptionBars = [
    { label: 'Agriculture', val: 85, color: '#2563eb' },
    { label: 'Domestic', val: 10, color: '#0ea5e9' },
    { label: 'Industry', val: 5, color: '#10b981' },
  ];

  return (
    <div className="p-8 w-full max-w-[1600px] mx-auto">

      {/* Header - Clean and Professional */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1" style={{ fontFamily: 'var(--font-display)' }}>
            Water Resources Dashboard
          </h1>
          <p className="text-sm text-slate-600 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live sensor data stream - Updated every 5 minutes
          </p>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50 transition-all text-slate-700"
          >
            <Filter size={16} />
            Filter
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Download size={16} />
            Export Report
          </motion.button>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <TechStat {...s} />
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Area Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 rounded-xl border border-slate-200 p-6 bg-white hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Activity size={18} className="text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900" style={{ fontFamily: 'var(--font-display)' }}>
                    Groundwater Levels
                  </h3>
                </div>
                <p className="text-xs text-slate-600">Annual trend analysis</p>
              </div>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Consumption Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-xl border border-slate-200 p-6 bg-white hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Water Consumption
            </h3>
            <div className="space-y-6">
              {consumptionBars.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                    <span className="text-sm font-bold text-slate-900">{item.val}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.val}%` }}
                      transition={{ delay: 0.6 + idx * 0.1, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;

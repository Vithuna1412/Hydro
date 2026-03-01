import React, { useState, useEffect } from 'react';
import {
  AlertTriangle, Activity, Wind, Info, ChevronRight,
  Shield, AlertOctagon, CheckCircle2, Sparkles, Map as MapIcon,
  ArrowLeft, Droplets, Layers, RefreshCw, TrendingUp, TrendingDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { RiskHierarchy, StateData, District } from '../types';

const DEMO_DATA: RiskHierarchy = [
  {
    name: "Maharashtra", risk: "High", avg_extraction: 78,
    districts: [
      { id: 'm1', name: 'Pune', status: 'Safe', risk: 'Low', metrics: { stage: 55, rainfall: 700, recharge: 120, extraction_irrigation: 40, extraction_domestic: 20 } },
      { id: 'm2', name: 'Latur', status: 'Critical', risk: 'High', metrics: { stage: 92, rainfall: 400, recharge: 80, extraction_irrigation: 85, extraction_domestic: 10 } },
      { id: 'm3', name: 'Nashik', status: 'Semi-Critical', risk: 'Medium', metrics: { stage: 68, rainfall: 550, recharge: 100, extraction_irrigation: 60, extraction_domestic: 15 } },
    ]
  },
  {
    name: "Karnataka", risk: "Medium", avg_extraction: 65,
    districts: [
      { id: 'k1', name: 'Bangalore Urban', status: 'Over-Exploited', risk: 'High', metrics: { stage: 120, rainfall: 850, recharge: 200, extraction_irrigation: 10, extraction_domestic: 90 } },
      { id: 'k2', name: 'Mysore', status: 'Safe', risk: 'Low', metrics: { stage: 45, rainfall: 900, recharge: 150, extraction_irrigation: 50, extraction_domestic: 20 } },
    ]
  },
  {
    name: "Punjab", risk: "High", avg_extraction: 160,
    districts: [
      { id: 'p1', name: 'Ludhiana', status: 'Critical', risk: 'High', metrics: { stage: 165, rainfall: 400, recharge: 50, extraction_irrigation: 95, extraction_domestic: 5 } },
    ]
  },
  {
    name: "Rajasthan", risk: "High", avg_extraction: 140,
    districts: [
      { id: 'r1', name: 'Jaipur', status: 'Critical', risk: 'High', metrics: { stage: 140, rainfall: 300, recharge: 40, extraction_irrigation: 80, extraction_domestic: 30 } }
    ]
  }
];

const RiskAnalysis = () => {
  const [hierarchy, setHierarchy] = useState<RiskHierarchy>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<StateData | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [aiInsight, setAiInsight] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await api.getRiskHierarchy();
      if (Array.isArray(data) && data.length > 0) {
        setHierarchy(data);
      } else throw new Error("Empty data");
    } catch (err) {
      setHierarchy(DEMO_DATA);
      setError("Backend unreachable. Showing demo data.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case 'high': return { bg: '#fef2f2', border: '#fecaca', text: '#dc2626' };
      case 'medium': return { bg: '#fffbeb', border: '#fed7aa', text: '#d97706' };
      case 'low': return { bg: '#f0fdf4', border: '#bbf7d0', text: '#16a34a' };
      default: return { bg: '#f8fafc', border: '#e2e8f0', text: '#64748b' };
    }
  };

  const getRiskBadge = (risk: string) => {
    const r = risk?.toLowerCase();
    if (r === 'high') return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold"><AlertOctagon size={11} /> High Risk</span>;
    if (r === 'medium') return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold"><AlertTriangle size={11} /> Moderate</span>;
    return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold"><CheckCircle2 size={11} /> Stable</span>;
  };

  const generateAiInsight = async (district: District) => {
    setAiLoading(true);
    setAiInsight('');
    try {
      const prompt = `Analyze water risk for ${district.name}: Stage ${district.metrics.stage}%, Rainfall ${district.metrics.rainfall}mm, Status: ${district.status}`;
      const response = await api.queryAI('district water risk', prompt);
      setAiInsight(response.answer || 'No insights available');
    } catch {
      setAiInsight('AI insight temporarily unavailable. Check back later.');
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full" style={{ background: 'var(--bg-main)' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 rounded-full"
          style={{ borderColor: 'var(--border-main)', borderTopColor: 'var(--primary)' }}
        />
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto" style={{ background: 'var(--bg-main)' }}>
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'var(--gradient-main)', boxShadow: 'var(--shadow-blue)' }}>
                  <Shield size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold" style={{ color: 'var(--text-main)' }}>
                    Water Risk Analysis
                  </h1>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Comprehensive groundwater risk assessment across India
                  </p>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchData}
              className="px-4 py-2 rounded-xl flex items-center gap-2"
              style={{
                background: 'white',
                border: '1px solid var(--border-main)',
                color: 'var(--primary)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <RefreshCw size={16} />
              <span className="text-sm font-semibold">Refresh Data</span>
            </motion.button>
          </div>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 px-4 py-3 rounded-xl flex items-center gap-3"
              style={{ background: '#fef3c7', border: '1px solid #fde047' }}
            >
              <Info size={16} style={{ color: '#d97706' }} />
              <span className="text-sm" style={{ color: '#92400e' }}>{error}</span>
            </motion.div>
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {!selectedState ? (
            /* State Grid View */
            <motion.div
              key="state-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {hierarchy.map((state, idx) => {
                const colors = getRiskColor(state.risk);
                return (
                  <motion.div
                    key={state.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
                    onClick={() => setSelectedState(state)}
                    className="p-6 rounded-2xl cursor-pointer transition-all"
                    style={{
                      background: 'white',
                      border: '1px solid var(--border-main)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ background: colors.bg, border: `1px solid ${colors.border}` }}>
                          <MapIcon size={20} style={{ color: colors.text }} />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg" style={{ color: 'var(--text-main)' }}>
                            {state.name}
                          </h3>
                          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                            {state.districts.length} districts
                          </p>
                        </div>
                      </div>
                      <ChevronRight size={20} style={{ color: 'var(--text-tertiary)' }} />
                    </div>

                    <div className="mb-4">
                      {getRiskBadge(state.risk)}
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: 'var(--bg-subtle)' }}>
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                        Avg Extraction
                      </span>
                      <div className="flex items-center gap-2">
                        {state.avg_extraction > 100 ? (
                          <TrendingUp size={14} className="text-red-600" />
                        ) : (
                          <TrendingDown size={14} className="text-green-600" />
                        )}
                        <span className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                          {state.avg_extraction}%
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : !selectedDistrict ? (
            /* District View */
            <motion.div
              key="district-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <motion.button
                whileHover={{ x: -4 }}
                onClick={() => setSelectedState(null)}
                className="flex items-center gap-2 mb-6 px-3 py-2 rounded-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                <ArrowLeft size={16} />
                <span className="text-sm font-semibold">Back to States</span>
              </motion.button>

              <div className="mb-8 p-6 rounded-2xl"
                style={{ background: 'white', border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-md)' }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ background: 'var(--gradient-soft)' }}>
                    <MapIcon size={28} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                      {selectedState.name}
                    </h2>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {selectedState.districts.length} districts monitored
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {getRiskBadge(selectedState.risk)}
                  <div className="h-6 w-px" style={{ background: 'var(--border-main)' }} />
                  <div className="flex items-center gap-2">
                    <Droplets size={16} style={{ color: 'var(--primary)' }} />
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Extraction: {selectedState.avg_extraction}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {selectedState.districts.map((district, idx) => {
                  const colors = getRiskColor(district.risk);
                  return (
                    <motion.div
                      key={district.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
                      onClick={() => { setSelectedDistrict(district); generateAiInsight(district); }}
                      className="p-5 rounded-2xl cursor-pointer transition-all"
                      style={{
                        background: 'white',
                        border: '1px solid var(--border-main)',
                        boxShadow: 'var(--shadow-sm)',
                      }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg" style={{ color: 'var(--text-main)' }}>
                          {district.name}
                        </h3>
                        <ChevronRight size={18} style={{ color: 'var(--text-tertiary)' }} />
                      </div>
                      <div className="mb-4">
                        {getRiskBadge(district.risk)}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl" style={{ background: 'var(--bg-subtle)' }}>
                          <p className="text-xs mb-1" style={{ color: 'var(--text-tertiary)' }}>Stage</p>
                          <p className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>{district.metrics.stage}%</p>
                        </div>
                        <div className="p-3 rounded-xl" style={{ background: 'var(--bg-subtle)' }}>
                          <p className="text-xs mb-1" style={{ color: 'var(--text-tertiary)' }}>Rainfall</p>
                          <p className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>{district.metrics.rainfall}mm</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* District Detail View */
            <motion.div
              key="district-detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <motion.button
                whileHover={{ x: -4 }}
                onClick={() => { setSelectedDistrict(null); setAiInsight(''); }}
                className="flex items-center gap-2 mb-6 px-3 py-2 rounded-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                <ArrowLeft size={16} />
                <span className="text-sm font-semibold">Back to Districts</span>
              </motion.button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {/* District Header */}
                  <div className="p-6 rounded-2xl"
                    style={{ background: 'white', border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-md)' }}>
                    <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-main)' }}>
                      {selectedDistrict.name}
                    </h2>
                    <div className="flex items-center gap-3 mb-4">
                      {getRiskBadge(selectedDistrict.risk)}
                      <span className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                        {selectedDistrict.status}
                      </span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Groundwater Stage', value: `${selectedDistrict.metrics.stage}%`, icon: Layers },
                      { label: 'Annual Rainfall', value: `${selectedDistrict.metrics.rainfall}mm`, icon: Droplets },
                      { label: 'Recharge Rate', value: `${selectedDistrict.metrics.recharge}%`, icon: Activity },
                      { label: 'Irrigation Usage', value: `${selectedDistrict.metrics.extraction_irrigation}%`, icon: Wind },
                    ].map((metric, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="p-5 rounded-2xl"
                        style={{ background: 'white', border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-sm)' }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ background: 'var(--gradient-soft)' }}>
                            <metric.icon size={20} style={{ color: 'var(--primary)' }} />
                          </div>
                          <p className="text-xs font-semibold" style={{ color: 'var(--text-tertiary)' }}>
                            {metric.label}
                          </p>
                        </div>
                        <p className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                          {metric.value}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* AI Insights */}
                <div className="p-6 rounded-2xl"
                  style={{ background: 'white', border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-md)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: 'var(--gradient-main)', boxShadow: 'var(--shadow-blue)' }}>
                      <Sparkles size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold" style={{ color: 'var(--text-main)' }}>AI Insights</h3>
                  </div>

                  {aiLoading ? (
                    <div className="flex items-center gap-2">
                      {[0, 1, 2].map(i => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full"
                          style={{ background: 'var(--primary)' }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  ) : aiInsight ? (
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {aiInsight}
                    </p>
                  ) : (
                    <p className="text-sm italic" style={{ color: 'var(--text-tertiary)' }}>
                      Generating insights...
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RiskAnalysis;

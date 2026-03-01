import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ChevronRight, MapPin, Download, Filter, Search, TrendingUp, Droplets, AlertCircle } from 'lucide-react';

const states = [
  {
    name: 'Andhra Pradesh',
    waterLevel: 72,
    risk: 'Medium',
    trend: '+5%',
    districts: ['Anantapur', 'Chittoor', 'East Godavari', 'Guntur', 'Krishna', 'Kurnool', 'Nellore', 'Prakasam', 'Srikakulam', 'Visakhapatnam', 'Vizianagaram', 'West Godavari']
  },
  {
    name: 'Arunachal Pradesh',
    waterLevel: 65,
    risk: 'Low',
    trend: '-2%',
    districts: ['Anjaw', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang', 'Kamle', 'Kra Daadi', 'Kurung Kumey', 'Lepa Rada', 'Lohit', 'Longding', 'Lower Dibang Valley']
  },
  {
    name: 'Assam',
    waterLevel: 80,
    risk: 'High',
    trend: '+12%',
    districts: ['Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo', 'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Dima Hasao']
  },
  {
    name: 'Bihar',
    waterLevel: 75,
    risk: 'Medium',
    trend: '+8%',
    districts: ['Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur', 'Bhojpur', 'Buxar', 'Darbhanga', 'East Champaran']
  },
  {
    name: 'Chhattisgarh',
    waterLevel: 68,
    risk: 'Medium',
    trend: '+3%',
    districts: ['Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur', 'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg']
  },
  {
    name: 'Gujarat',
    waterLevel: 85,
    risk: 'High',
    trend: '+15%',
    districts: ['Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar', 'Botad', 'Chhota Udaipur', 'Dahod']
  },
  {
    name: 'Haryana',
    waterLevel: 82,
    risk: 'High',
    trend: '+10%',
    districts: ['Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal']
  },
  {
    name: 'Himachal Pradesh',
    waterLevel: 55,
    risk: 'Low',
    trend: '-1%',
    districts: ['Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu', 'Lahaul and Spiti', 'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una']
  },
  {
    name: 'Maharashtra',
    waterLevel: 78,
    risk: 'High',
    trend: '+9%',
    districts: ['Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli']
  },
];

const Report: React.FC = () => {
  const [selectedState, setSelectedState] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState<string>('All');

  const filteredStates = states.filter(state =>
    state.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterRisk === 'All' || state.risk === filterRisk)
  );

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return { bg: '#fef2f2', border: '#fecaca', text: '#dc2626' };
      case 'Medium': return { bg: '#fffbeb', border: '#fed7aa', text: '#d97706' };
      case 'Low': return { bg: '#f0fdf4', border: '#bbf7d0', text: '#16a34a' };
      default: return { bg: '#f8fafc', border: '#e2e8f0', text: '#64748b' };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto"
      style={{ background: 'var(--bg-main)' }}
    >
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--gradient-main)', boxShadow: 'var(--shadow-blue)' }}>
                <FileText size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold" style={{ color: 'var(--text-main)' }}>
                  Water Resource Reports
                </h1>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Comprehensive state-wise water level analysis
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl flex items-center gap-2"
              style={{
                background: 'var(--gradient-main)',
                color: 'white',
                boxShadow: 'var(--shadow-blue)',
              }}
            >
              <Download size={16} />
              <span className="text-sm font-semibold">Export All</span>
            </motion.button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-tertiary)' }} />
              <input
                type="text"
                placeholder="Search states..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border text-sm"
                style={{
                  background: 'white',
                  border: '1px solid var(--border-main)',
                  color: 'var(--text-main)',
                }}
              />
            </div>
            <div className="flex gap-2">
              {['All', 'High', 'Medium', 'Low'].map(risk => (
                <motion.button
                  key={risk}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterRisk(risk)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                  style={filterRisk === risk
                    ? { background: 'var(--gradient-main)', color: 'white', boxShadow: 'var(--shadow-blue)' }
                    : { background: 'white', border: '1px solid var(--border-main)', color: 'var(--text-secondary)' }
                  }
                >
                  {risk}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!selectedState ? (
            /* States Grid */
            <motion.div
              key="states-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredStates.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                    No states match your search criteria
                  </p>
                </div>
              ) : (
                filteredStates.map((state, index) => {
                  const colors = getRiskColor(state.risk);
                  return (
                    <motion.div
                      key={state.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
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
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ background: colors.bg, border: `1px solid ${colors.border}` }}>
                            <MapPin size={24} style={{ color: colors.text }} />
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

                      <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold"
                          style={{ background: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}>
                          {state.risk} Risk
                        </span>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold"
                          style={{
                            background: state.trend.startsWith('+') ? '#fef2f2' : '#f0fdf4',
                            color: state.trend.startsWith('+') ? '#dc2626' : '#16a34a'
                          }}>
                          <TrendingUp size={11} />
                          {state.trend}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl" style={{ background: 'var(--bg-subtle)' }}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                            Water Level
                          </span>
                          <span className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                            {state.waterLevel}m
                          </span>
                        </div>
                        <div className="mt-2 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-main)' }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(state.waterLevel / 100) * 100}%` }}
                            transition={{ duration: 1, delay: index * 0.05 }}
                            className="h-full"
                            style={{ background: colors.text }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </motion.div>
          ) : (
            /* State Detail View */
            <motion.div
              key="state-detail"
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
                <ChevronRight size={16} className="rotate-180" />
                <span className="text-sm font-semibold">Back to States</span>
              </motion.button>

              {/* State Header */}
              <div className="mb-8 p-6 rounded-2xl"
                style={{ background: 'white', border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-md)' }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{ background: 'var(--gradient-soft)' }}>
                      <MapPin size={32} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold mb-1" style={{ color: 'var(--text-main)' }}>
                        {selectedState.name}
                      </h2>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Comprehensive water resource data
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-3 rounded-xl flex items-center gap-2"
                    style={{
                      background: 'var(--gradient-main)',
                      color: 'white',
                      boxShadow: 'var(--shadow-blue)',
                    }}
                  >
                    <Download size={18} />
                    <span className="font-semibold">Download Report</span>
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                  {[
                    { label: 'Water Level', value: `${selectedState.waterLevel}m`, icon: Droplets },
                    { label: 'Risk Level', value: selectedState.risk, icon: AlertCircle },
                    { label: 'Districts', value: selectedState.districts.length, icon: MapPin },
                    { label: 'Trend', value: selectedState.trend, icon: TrendingUp },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 rounded-xl"
                      style={{ background: 'var(--bg-subtle)' }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <stat.icon size={16} style={{ color: 'var(--primary)' }} />
                        <span className="text-xs font-semibold" style={{ color: 'var(--text-tertiary)' }}>
                          {stat.label}
                        </span>
                      </div>
                      <p className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                        {stat.value}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Districts List */}
              <div className="p-6 rounded-2xl"
                style={{ background: 'white', border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-sm)' }}>
                <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-main)' }}>
                  Districts ({selectedState.districts.length})
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {selectedState.districts.map((district: string, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.02 }}
                      whileHover={{ scale: 1.05 }}
                      className="p-3 rounded-xl text-center cursor-pointer"
                      style={{
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-main)',
                      }}
                    >
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                        {district}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Report;

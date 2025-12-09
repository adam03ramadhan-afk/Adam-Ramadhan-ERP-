import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FinancialMetric } from '../types';
import { ArrowUpRight, ArrowDownRight, DollarSign, Activity, Package } from 'lucide-react';

interface DashboardProps {
  metrics: FinancialMetric[];
  chartData: any[];
}

const KPICard: React.FC<{ metric: FinancialMetric; icon: React.ReactNode; color: string }> = ({ metric, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-white`}>
        {icon}
      </div>
      <span className={`text-sm font-semibold flex items-center ${metric.trendDirection === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
        {metric.trendDirection === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {metric.trend}%
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">{metric.label}</h3>
    <p className="text-2xl font-bold text-slate-800 mt-1">
      {metric.label.includes('Count') ? metric.value : `$${metric.value.toLocaleString()}`}
    </p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ metrics, chartData }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          metric={metrics[0]} 
          icon={<DollarSign className="text-emerald-600" size={24} />} 
          color="bg-emerald-600" 
        />
        <KPICard 
          metric={metrics[1]} 
          icon={<DollarSign className="text-rose-600" size={24} />} 
          color="bg-rose-600" 
        />
        <KPICard 
          metric={metrics[2]} 
          icon={<Activity className="text-blue-600" size={24} />} 
          color="bg-blue-600" 
        />
        <KPICard 
          metric={metrics[3]} 
          icon={<Package className="text-amber-600" size={24} />} 
          color="bg-amber-600" 
        />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-800 mb-6">Revenue Flow Analysis</h2>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e11d48" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `$${value/1000}k`} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#059669" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              <Area type="monotone" dataKey="expenses" stroke="#e11d48" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
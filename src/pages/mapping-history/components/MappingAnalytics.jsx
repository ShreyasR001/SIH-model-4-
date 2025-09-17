import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const MappingAnalytics = ({ analyticsData = {} }) => {
  const {
    accuracyTrends = [],
    topMappedTerms = [],
    systemDistribution = [],
    confidenceAverages = [],
    monthlyMappings = [],
    validationStats = {}
  } = analyticsData;

  const COLORS = ['#2563EB', '#059669', '#7C3AED', '#DC2626', '#F59E0B'];

  const StatCard = ({ title, value, change, icon, color = 'primary' }) => (
    <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${
              change > 0 ? 'text-success' : 'text-error'
            }`}>
              <Icon name={change > 0 ? 'TrendingUp' : 'TrendingDown'} size={14} />
              <span className="ml-1">{Math.abs(change)}% from last month</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          color === 'primary' ? 'bg-primary/10 text-primary' :
          color === 'success' ? 'bg-success/10 text-success' :
          color === 'warning'? 'bg-warning/10 text-warning' : 'bg-accent/10 text-accent'
        }`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Mappings"
          value="2,847"
          change={12}
          icon="Database"
          color="primary"
        />
        <StatCard
          title="Average Confidence"
          value="87.3%"
          change={3.2}
          icon="Target"
          color="success"
        />
        <StatCard
          title="Validated Mappings"
          value="2,156"
          change={-2.1}
          icon="CheckCircle"
          color="success"
        />
        <StatCard
          title="Pending Validation"
          value="691"
          change={8.7}
          icon="Clock"
          color="warning"
        />
      </div>
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Accuracy Trends */}
        <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Mapping Accuracy Trends</h3>
            <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={accuracyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="month" 
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#64748B"
                  fontSize={12}
                  domain={[70, 100]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="accuracy" 
                  stroke="#2563EB" 
                  strokeWidth={3}
                  dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Distribution */}
        <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">AYUSH System Distribution</h3>
            <Icon name="PieChart" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={systemDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {systemDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            {systemDistribution?.map((entry, index) => (
              <div key={entry?.system} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                />
                <span className="text-sm text-muted-foreground">
                  {entry?.system} ({entry?.count})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Mapped Terms */}
        <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Most Frequently Mapped Terms</h3>
            <Icon name="BarChart3" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topMappedTerms} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  type="number"
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis 
                  type="category"
                  dataKey="term"
                  stroke="#64748B"
                  fontSize={10}
                  width={100}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" fill="#059669" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Mapping Volume */}
        <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Monthly Mapping Volume</h3>
            <Icon name="Calendar" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyMappings}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="month" 
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#64748B"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="mappings" fill="#7C3AED" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Validation Statistics */}
      <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Validation Statistics</h3>
          <Icon name="Shield" size={20} className="text-muted-foreground" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="CheckCircle" size={24} className="text-success" />
            </div>
            <p className="text-2xl font-bold text-foreground">75.7%</p>
            <p className="text-sm text-muted-foreground">Validation Rate</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Clock" size={24} className="text-warning" />
            </div>
            <p className="text-2xl font-bold text-foreground">2.3 days</p>
            <p className="text-sm text-muted-foreground">Avg. Validation Time</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Users" size={24} className="text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">12</p>
            <p className="text-sm text-muted-foreground">Active Validators</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MappingAnalytics;
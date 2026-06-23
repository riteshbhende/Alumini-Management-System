import React from 'react';
import Card from '../components/ui/Card';
import AnalyticsChart from '../components/analytics/AnalyticsChart';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const companyData = [
  { name: 'Google', count: 48, fill: '#4285F4' },
  { name: 'Microsoft', count: 36, fill: '#F25022' },
  { name: 'Stripe', count: 24, fill: '#635BFF' },
  { name: 'Meta', count: 18, fill: '#0668E1' },
  { name: 'Amazon', count: 30, fill: '#FF9900' },
];

const majorData = [
  { name: 'Computer Science', value: 400 },
  { name: 'Information Tech', value: 300 },
  { name: 'Data Analytics', value: 200 },
  { name: 'Business Admin', value: 150 },
];

const COLORS = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#ede9fe'];

const Analytics = () => {
  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Alumni Statistics & Insights</h1>
        <p className="text-xs text-slate-555 dark:text-slate-400 mt-0.5">Demographics representation and career distribution datasets</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Company Distribution using AnalyticsChart */}
        <AnalyticsChart
          title="Top Alumni Employers"
          subtitle="Registered alumni employment statistics"
          data={companyData}
        />

        {/* Major Distribution */}
        <Card title="Placement Distribution by Major" subtitle="University major percentages in active careers">
          <div className="flex flex-col sm:flex-row items-center justify-between mt-4">
            <div className="h-56 w-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={majorData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {majorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-2 mt-4 sm:mt-0">
              {majorData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-xs">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{entry.name}</span>
                  <span className="text-slate-450">({entry.value} placements)</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;

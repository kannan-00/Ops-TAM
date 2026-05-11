import { Card } from '../components/ui-shared';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, Users, Truck, Clock } from 'lucide-react';

const volumeData = [
  { name: 'Mon', shipments: 400 },
  { name: 'Tue', shipments: 600 },
  { name: 'Wed', shipments: 500 },
  { name: 'Thu', shipments: 700 },
  { name: 'Fri', shipments: 900 },
  { name: 'Sat', shipments: 400 },
  { name: 'Sun', shipments: 300 },
];

const regionalData = [
  { name: 'Riyadh', onTime: 92, delayed: 8 },
  { name: 'Dubai', onTime: 88, delayed: 12 },
  { name: 'Jeddah', onTime: 85, delayed: 15 },
  { name: 'Doha', onTime: 95, delayed: 5 },
  { name: 'Abu Dhabi', onTime: 90, delayed: 10 },
];

const fleetStatusData = [
  { name: 'Active', value: 65, color: '#0ea5e9' },
  { name: 'Maintenance', value: 15, color: '#f59e0b' },
  { name: 'Idle', value: 20, color: '#94a3b8' },
];

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Operational Analytics</h2>
        <p className="text-foreground/50">Performance insights and fleet optimization data</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground/40 uppercase">Success Rate</p>
            <h4 className="text-2xl font-bold">94.2%</h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground/40 uppercase">Avg. Delay</p>
            <h4 className="text-2xl font-bold">14 mins</h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground/40 uppercase">Fuel Efficiency</p>
            <h4 className="text-2xl font-bold">8.4 km/L</h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground/40 uppercase">Driver Score</p>
            <h4 className="text-2xl font-bold">4.85/5</h4>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipment Volume Chart */}
        <Card title="Delivery Volume" subtitle="Weekly shipment throughput">
          <div className="h-80 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'currentColor', opacity: 0.5, fontSize: 12 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'currentColor', opacity: 0.5, fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--surface)', 
                    borderColor: 'var(--border)',
                    borderRadius: '12px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="shipments" 
                  stroke="var(--primary)" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: 'var(--primary)' }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Regional Performance Chart */}
        <Card title="Regional Performance" subtitle="On-time vs Delayed deliveries (%)">
          <div className="h-80 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'currentColor', opacity: 0.5, fontSize: 12 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'currentColor', opacity: 0.5, fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ 
                    backgroundColor: 'var(--surface)', 
                    borderColor: 'var(--border)',
                    borderRadius: '12px'
                  }} 
                />
                <Bar dataKey="onTime" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="delayed" fill="var(--secondary)" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Fleet Status Chart */}
        <Card title="Fleet Status" subtitle="Resource allocation overview">
          <div className="h-80 w-full mt-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fleetStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {fleetStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--surface)', 
                    borderColor: 'var(--border)',
                    borderRadius: '12px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 pr-8">
              {fleetStatusData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-xs text-foreground/40">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Route Density (Placeholder for high-end feel) */}
        <Card title="Route Utilization" subtitle="Most frequent delivery corridors">
          <div className="space-y-4 mt-4">
            {[
              { route: 'Dubai - Abu Dhabi', load: 95 },
              { route: 'Riyadh - Dammam', load: 82 },
              { route: 'Jeddah - Mecca', load: 68 },
              { route: 'Doha - Lusail', load: 45 },
            ].map((route) => (
              <div key={route.route}>
                <div className="flex justify-between text-sm mb-1.5 font-medium">
                  <span>{route.route}</span>
                  <span className="text-primary">{route.load}%</span>
                </div>
                <div className="w-full h-2 bg-foreground/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary" 
                    style={{ width: `${route.load}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

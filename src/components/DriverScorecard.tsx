import { type Driver } from '../types';
import { Badge } from './ui-shared';
import { X, Award, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';

interface DriverScorecardProps {
  driver: Driver;
  onClose: () => void;
}

export const DriverScorecard = ({ driver, onClose }: DriverScorecardProps) => {
  const data = [
    { name: 'Score', value: driver.performanceScore, fill: 'var(--primary)' }
  ];

  const breakdown = [
    { label: 'On-Time Rate', value: '98%', icon: Clock, color: 'text-emerald-500' },
    { label: 'POD Compliance', value: '100%', icon: ShieldCheck, color: 'text-primary' },
    { label: 'Distance (MTD)', value: '4,250 km', icon: MapPin, color: 'text-amber-500' },
    { label: 'Safety Incidents', value: '0', icon: AlertTriangle, color: 'text-foreground/40' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-surface border border-border w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="relative h-32 bg-primary">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute -bottom-12 left-8 flex items-end gap-4">
            <img src={driver.avatar} alt={driver.name} className="w-24 h-24 rounded-2xl border-4 border-surface shadow-lg object-cover" />
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-white drop-shadow-md">{driver.name}</h2>
              <Badge variant="secondary">ID: {driver.id}</Badge>
            </div>
          </div>
        </div>

        <div className="p-8 pt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-foreground/70 uppercase tracking-wider text-xs">Performance Gauge</h3>
              <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold">
                <Award className="w-3 h-3" /> Top Tier
              </div>
            </div>
            
            <div className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart 
                  innerRadius="80%" 
                  outerRadius="100%" 
                  data={data} 
                  startAngle={90} 
                  endAngle={450}
                >
                  <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                  />
                  <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={15}
                    fill={driver.performanceScore > 90 ? '#10b981' : '#3b82f6'}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black">{driver.performanceScore}</span>
                <span className="text-xs font-bold text-foreground/40 uppercase">Overall Index</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-foreground/70 uppercase tracking-wider text-xs mb-2">Metrics Breakdown</h3>
            {breakdown.map((item) => (
              <div key={item.label} className="p-4 rounded-2xl bg-foreground/5 border border-border flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg bg-surface shadow-sm", item.color)}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground/70">{item.label}</span>
                </div>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 border-t border-border bg-foreground/2 flex gap-4">
          <button className="flex-1 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
            Assign New Route
          </button>
          <button className="flex-1 py-3 bg-surface border border-border rounded-xl font-bold hover:bg-foreground/5 transition-colors">
            Download Log
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

import { Clock } from 'lucide-react';
import { cn } from '../lib/utils';

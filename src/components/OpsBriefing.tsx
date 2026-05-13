import { useState, useEffect } from 'react';
import { useOps } from '../context/OpsContext';
import { Card } from './ui-shared';
import { Sparkles, RefreshCw, AlertTriangle, Truck, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const OpsBriefing = () => {
  const { shipments, drivers } = useOps();
  const [briefing, setBriefing] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateBriefing = () => {
    setLoading(true);
    // Simulating AI generation delay
    setTimeout(() => {
      const delayed = shipments.filter(s => s.status === 'DELAYED').length;
      const critical = shipments.filter(s => s.priority === 'CRITICAL').length;
      const availableDrivers = drivers.filter(d => d.availability === 'AVAILABLE').length;
      
      const text = `Good morning. Today's operations are stable but require focus on ${delayed} delayed shipments. There are ${critical} critical priority loads currently in transit. We have ${availableDrivers} drivers on standby in Dubai and Riyadh. Vehicle TRK-009 is approaching its maintenance interval in 3 days. Recommend prioritizing the Kuwait route dispatch due to expected border congestion.`;
      
      setBriefing(text);
      setLoading(false);
    }, 2000);
  };

  useEffect(() => {
    generateBriefing();
  }, []);

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-surface to-surface border-primary/20 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="w-24 h-24 text-primary" />
      </div>
      
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Ops AI Briefing</h3>
            <p className="text-xs text-foreground/50">Dynamic operational intelligence</p>
          </div>
        </div>
        <button 
          onClick={generateBriefing}
          disabled={loading}
          className="p-2 hover:bg-primary/5 rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw className={cn("w-4 h-4 text-primary", loading && "animate-spin")} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <div className="h-4 bg-foreground/5 rounded-full animate-pulse w-full" />
            <div className="h-4 bg-foreground/5 rounded-full animate-pulse w-3/4" />
            <div className="h-4 bg-foreground/5 rounded-full animate-pulse w-5/6" />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm leading-relaxed text-foreground/80 space-y-4"
          >
            <p>{briefing}</p>
            
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="p-3 rounded-xl bg-red-500/5 border border-red-500/10">
                <AlertTriangle className="w-4 h-4 text-red-500 mb-1" />
                <p className="text-[10px] uppercase font-bold text-red-500/60">Risk</p>
                <p className="text-sm font-bold">High</p>
              </div>
              <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                <Truck className="w-4 h-4 text-primary mb-1" />
                <p className="text-[10px] uppercase font-bold text-primary/60">Fleet</p>
                <p className="text-sm font-bold">88% Util</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                <Clock className="w-4 h-4 text-emerald-500 mb-1" />
                <p className="text-[10px] uppercase font-bold text-emerald-500/60">SLA</p>
                <p className="text-sm font-bold">96.4%</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

import { cn } from '../lib/utils';

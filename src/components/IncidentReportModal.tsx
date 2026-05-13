import React, { useState } from 'react';
import { type Shipment } from '../types';
import { X, FileText, Download, Printer, Share2, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface IncidentReportModalProps {
  shipment: Shipment;
  onClose: () => void;
}

export const IncidentReportModal = ({ shipment, onClose }: IncidentReportModalProps) => {
  const [isGenerating, setIsGenerating] = useState(true);
  
  React.useEffect(() => {
    const timer = setTimeout(() => setIsGenerating(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const reportData = {
    incidentId: `INC-${Math.floor(Math.random() * 100000)}`,
    date: new Date().toLocaleDateString(),
    severity: shipment.priority === 'CRITICAL' ? 'SEVERE' : 'MODERATE',
    summary: `Shipment ${shipment.id} for ${shipment.clientName} has encountered a logistical delay on the ${shipment.pickup.city} to ${shipment.destination.city} corridor. Current status is ${shipment.status.replace('_', ' ')}.`,
    rootCause: "Unexpected border congestion at Batha Border Crossing combined with secondary vehicle sensor malfunction.",
    impact: "Initial delivery window missed by estimated 4.5 hours. Risk to SLA penalty: MEDIUM.",
    remediation: "Alternative driver assigned for the second leg. Real-time GPS tracking enabled for client portal. Organizational escalation to Level 2 support.",
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-surface border border-border w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-border flex justify-between items-center bg-foreground/2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary text-white">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-xl">Incident Report Generator</h2>
              <p className="text-xs text-foreground/50 uppercase tracking-widest font-bold">Logistics Intelligence Unit</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-foreground/5 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-white text-black font-serif">
          {isGenerating ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <Sparkles className="w-6 h-6 text-primary absolute inset-0 m-auto animate-pulse" />
              </div>
              <p className="text-foreground/50 animate-pulse font-sans font-bold">Synthesizing Incident Data...</p>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* Report Header */}
              <div className="flex justify-between items-start border-b-2 border-black pb-4">
                <div>
                  <h1 className="text-3xl font-black uppercase tracking-tighter">Ops-TAM Intelligence</h1>
                  <p className="text-sm font-sans font-bold text-gray-500">OFFICIAL INCIDENT DOCUMENTATION</p>
                </div>
                <div className="text-right font-sans">
                  <p className="text-xs font-bold text-gray-400">REPORT NO.</p>
                  <p className="font-black text-lg">{reportData.incidentId}</p>
                </div>
              </div>

              {/* Summary Grid */}
              <div className="grid grid-cols-2 gap-8 font-sans border-b border-gray-100 pb-8">
                <div>
                  <h3 className="text-[10px] font-black text-gray-400 uppercase mb-2">Shipment Reference</h3>
                  <p className="font-bold text-lg">{shipment.id}</p>
                  <p className="text-sm text-gray-600">{shipment.clientName}</p>
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-gray-400 uppercase mb-2">Generated On</h3>
                  <p className="font-bold text-lg">{reportData.date}</p>
                  <p className="text-sm text-gray-600">HQ Timezone (GST)</p>
                </div>
              </div>

              {/* Sections */}
              <div className="space-y-6">
                <section>
                  <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider mb-3 text-red-600 font-sans">
                    <AlertCircle className="w-4 h-4" /> Executive Summary
                  </h3>
                  <p className="text-gray-800 leading-relaxed">{reportData.summary}</p>
                </section>

                <section>
                  <h3 className="text-sm font-black uppercase tracking-wider mb-3 text-black font-sans">Root Cause Analysis</h3>
                  <p className="text-gray-800 leading-relaxed bg-gray-50 p-4 rounded-lg border-l-4 border-black italic">
                    "{reportData.rootCause}"
                  </p>
                </section>

                <section>
                  <h3 className="text-sm font-black uppercase tracking-wider mb-3 text-black font-sans">Corrective Actions Taken</h3>
                  <ul className="list-disc list-inside text-gray-800 space-y-2">
                    {reportData.remediation.split('. ').map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Signatures */}
              <div className="pt-12 grid grid-cols-2 gap-12 font-sans opacity-50">
                <div className="border-t border-black pt-2">
                  <p className="text-[10px] font-bold">AUTHORIZED BY</p>
                  <p className="text-sm italic">AI Operations Manager</p>
                </div>
                <div className="border-t border-black pt-2">
                  <p className="text-[10px] font-bold">SYSTEM TIMESTAMP</p>
                  <p className="text-sm">{new Date().toISOString()}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="p-6 border-t border-border bg-foreground/2 flex gap-4">
          <button className="flex-1 py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform disabled:opacity-50" disabled={isGenerating}>
            <Download className="w-4 h-4" /> Download PDF
          </button>
          <button className="p-3 bg-surface border border-border rounded-xl font-bold flex items-center justify-center hover:bg-foreground/5 transition-colors disabled:opacity-50" disabled={isGenerating}>
            <Printer className="w-5 h-5" />
          </button>
          <button className="p-3 bg-surface border border-border rounded-xl font-bold flex items-center justify-center hover:bg-foreground/5 transition-colors disabled:opacity-50" disabled={isGenerating}>
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

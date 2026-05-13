import { useOps } from '../context/OpsContext';
import { Card  } from './ui-shared';
import { Check, X, AlertCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ApprovalQueue = () => {
  const { alerts, resolveAlert, updateShipmentStatus } = useOps();
  const pendingApprovals = alerts.filter(a => a.type === 'APPROVAL' && !a.resolved);

  const handleAction = (alertId: string, shipmentId: string, action: 'APPROVE' | 'REJECT') => {
    if (action === 'APPROVE') {
      updateShipmentStatus(shipmentId, 'ASSIGNED', 'System Admin');
    }
    resolveAlert(alertId);
  };

  return (
    <Card title="Approval Queue" subtitle="Pending operational authorizations">
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {pendingApprovals.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-8 text-center text-foreground/40 text-sm italic"
            >
              No pending approvals
            </motion.div>
          ) : (
            pendingApprovals.map((alert) => (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-4 rounded-xl bg-foreground/5 border border-border group hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{alert.message}</p>
                      <p className="text-xs text-foreground/40 mt-0.5">Shipment ID: {alert.shipmentId}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAction(alert.id, alert.shipmentId!, 'APPROVE')}
                    className="flex-1 py-2 bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 hover:bg-emerald-600 transition-colors"
                  >
                    <Check className="w-3 h-3" /> Approve
                  </button>
                  <button 
                    onClick={() => handleAction(alert.id, alert.shipmentId!, 'REJECT')}
                    className="flex-1 py-2 bg-red-500/10 text-red-500 rounded-lg text-xs font-bold flex items-center justify-center gap-1 hover:bg-red-500/20 transition-colors"
                  >
                    <X className="w-3 h-3" /> Reject
                  </button>
                  <button className="p-2 bg-foreground/5 text-foreground/50 rounded-lg hover:bg-foreground/10 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
};

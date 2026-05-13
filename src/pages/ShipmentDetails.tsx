import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOps } from '../context/OpsContext';
import { Card, StatusBadge, Badge, FormattedDate, FormattedDateTime, RiskBadge } from '../components/ui-shared';
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  FileText,
  Sparkles,
  Phone,
  Truck
} from 'lucide-react';
import { motion } from 'framer-motion';
import { calculateRiskScore } from '../lib/utils';
import { IncidentReportModal } from '../components/IncidentReportModal';

export default function ShipmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { shipments, drivers, vehicles } = useOps();
  const [showReport, setShowReport] = useState(false);

  const shipment = shipments.find(s => s.id === id);
  if (!shipment) return <div className="p-8 text-center text-foreground/50">Shipment not found</div>;

  const driver = drivers.find(d => d.id === shipment.driverId);
  const vehicle = vehicles.find(v => v.id === shipment.vehicleId);
  const risk = calculateRiskScore(shipment, driver);

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      {/* Navigation */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Shipments
      </button>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-bold tracking-tight">{shipment.id}</h2>
            <StatusBadge status={shipment.status} />
          </div>
          <p className="text-foreground/50 font-medium">{shipment.clientName} • Created on <FormattedDate date={shipment.timeline[shipment.timeline.length-1].timestamp} /></p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowReport(true)}
            className="px-4 py-2 bg-primary text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            <FileText className="w-4 h-4" /> Generate Report
          </button>
          <Badge variant={shipment.priority === 'CRITICAL' ? 'error' : 'warning'}>{shipment.priority} Priority</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Tracking & Route */}
        <div className="lg:col-span-2 space-y-8">
          <Card title="Operational Timeline" subtitle="Real-time status progression">
            <div className="space-y-8 relative before:absolute before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-border">
              {shipment.timeline.map((log, i) => (
                <motion.div 
                  key={log.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-surface border-2 border-primary flex items-center justify-center z-10 shadow-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-lg">{log.action}</p>
                      <p className="text-xs text-foreground/40"><FormattedDateTime date={log.timestamp} /></p>
                    </div>
                    <p className="text-sm text-foreground/60 mt-1">Updated by {log.user}</p>
                    {log.details && (
                      <div className="mt-3 p-4 bg-foreground/5 rounded-xl border border-border/50 text-sm italic text-foreground/80">
                        "{log.details}"
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card title="Route Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground/30 uppercase tracking-widest">Pickup Location</p>
                    <p className="font-bold text-lg mt-1">{shipment.pickup.name}</p>
                    <p className="text-foreground/50">{shipment.pickup.city}, {shipment.pickup.country}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground/30 uppercase tracking-widest">Destination</p>
                    <p className="font-bold text-lg mt-1">{shipment.destination.name}</p>
                    <p className="text-foreground/50">{shipment.destination.city}, {shipment.destination.country}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Driver & Vehicle */}
        <div className="space-y-8">
          <Card title="Risk Intelligence" className="bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground/50">Current Assessment</span>
                <RiskBadge risk={risk} />
              </div>
              <div className="p-4 rounded-xl bg-surface border border-border">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-primary mt-1" />
                  <p className="text-xs leading-relaxed text-foreground/70">
                    {risk === 'HIGH' 
                      ? "Critical intervention required. Multiple risk factors identified including driver fatigue and route delays."
                      : risk === 'MEDIUM'
                      ? "Monitoring recommended. Some variance in historical performance for this route segment."
                      : "Operational parameters within normal range. No immediate action required."}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {driver ? (
            <Card title="Driver Assigned">
              <div className="flex items-center gap-4 mb-6">
                <img src={driver.avatar} alt={driver.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-primary/20" />
                <div>
                  <h4 className="font-bold text-xl">{driver.name}</h4>
                  <p className="text-sm text-foreground/50">Score: {driver.performanceScore}/100</p>
                </div>
              </div>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-surface border border-border rounded-xl font-semibold hover:bg-foreground/5 transition-colors">
                  <Phone className="w-4 h-4" /> Call Driver
                </button>
              </div>
            </Card>
          ) : (
            <Card className="border-dashed border-2 flex flex-col items-center justify-center py-10">
              <User className="w-10 h-10 text-foreground/20 mb-3" />
              <p className="text-foreground/50 font-medium">No Driver Assigned</p>
              <button className="mt-4 text-primary font-bold hover:underline">Assign Now</button>
            </Card>
          )}

          {vehicle ? (
            <Card title="Vehicle Information">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-foreground/5 rounded-2xl">
                  <Truck className="w-8 h-8 text-foreground/40" />
                </div>
                <div>
                  <h4 className="font-bold text-xl">{vehicle.plateNumber}</h4>
                  <p className="text-sm text-foreground/50">{vehicle.model}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-foreground/5 rounded-xl text-center">
                  <p className="text-[10px] font-bold text-foreground/30 uppercase">Fuel Level</p>
                  <p className="font-bold text-primary">{vehicle.fuelLevel}%</p>
                </div>
                <div className="p-3 bg-foreground/5 rounded-xl text-center">
                  <p className="text-[10px] font-bold text-foreground/30 uppercase">Status</p>
                  <p className="font-bold text-emerald-500">{vehicle.status}</p>
                </div>
              </div>
            </Card>
          ) : (
             <Card className="border-dashed border-2 flex flex-col items-center justify-center py-10">
              <Truck className="w-10 h-10 text-foreground/20 mb-3" />
              <p className="text-foreground/50 font-medium">No Vehicle Assigned</p>
            </Card>
          )}
        </div>
      </div>

      {showReport && (
        <IncidentReportModal 
          shipment={shipment} 
          onClose={() => setShowReport(false)} 
        />
      )}
    </div>
  );
}

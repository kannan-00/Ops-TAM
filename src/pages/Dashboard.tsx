import { useOps } from '../context/OpsContext';
import { 
  Truck, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpRight,
  TrendingUp,
  MapPin,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn, calculateRiskScore } from '../lib/utils';
import { Card, StatusBadge, FormattedTime, RiskBadge, CountdownTimer } from '../components/ui-shared';
import { LiveMap } from '../components/LiveMap';
import { ApprovalQueue } from '../components/ApprovalQueue';
import { OpsBriefing } from '../components/OpsBriefing';

export default function Dashboard() {
  const { shipments, drivers, vehicles } = useOps();

  const activeShipments = shipments.filter(s => s.status !== 'DELIVERED');
  const delayedShipments = shipments.filter(s => s.status === 'DELAYED');
  const activeDrivers = drivers.filter(d => d.availability === 'ON_TRIP');
  const availableVehicles = vehicles.filter(v => v.status === 'ACTIVE' && !v.assignedShipmentId);

  const stats = [
    { label: 'Active Shipments', value: activeShipments.length, icon: Truck, color: 'text-primary' },
    { label: 'Delayed Shipments', value: delayedShipments.length, icon: AlertTriangle, color: 'text-secondary' },
    { label: 'Active Drivers', value: activeDrivers.length, icon: TrendingUp, color: 'text-emerald-500' },
    { label: 'Available Vehicles', value: availableVehicles.length, icon: CheckCircle2, color: 'text-primary' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Command Center</h2>
          <p className="text-foreground/50">Real-time logistics monitoring — GCC Region</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2 text-sm">
            Create Shipment <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="relative overflow-hidden group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-foreground/50">{stat.label}</p>
                  <h4 className="text-3xl font-bold mt-1">{stat.value}</h4>
                </div>
                <div className={cn("p-3 rounded-xl bg-foreground/5 group-hover:scale-110 transition-transform", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-500">
                <TrendingUp className="w-3 h-3" />
                <span>+12% from yesterday</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Live Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <LiveMap />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Briefing & Approvals */}
        <div className="lg:col-span-4 space-y-8">
          <OpsBriefing />
          <ApprovalQueue />
        </div>

        {/* Right Column: Active Shipments */}
        <div className="lg:col-span-8 space-y-8">
          <Card title="Active Shipments" subtitle="Operational priority view">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs font-semibold text-foreground/40 uppercase tracking-wider">
                    <th className="pb-3 px-2">ID</th>
                    <th className="pb-3 px-2">Client</th>
                    <th className="pb-3 px-2">Destination</th>
                    <th className="pb-3 px-2">Risk</th>
                    <th className="pb-3 px-2">Status</th>
                    <th className="pb-3 px-2">SLA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {activeShipments.map((shp) => (
                    <tr key={shp.id} className="hover:bg-foreground/5 transition-colors group">
                      <td className="py-4 px-2 font-mono text-sm font-bold text-primary">{shp.id}</td>
                      <td className="py-4 px-2 font-medium">{shp.clientName}</td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-foreground/30" />
                          <span className="text-sm">{shp.destination.city}</span>
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <RiskBadge risk={calculateRiskScore(shp, drivers.find(d => d.id === shp.driverId))} />
                      </td>
                      <td className="py-4 px-2"><StatusBadge status={shp.status} /></td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-foreground/30" />
                          <CountdownTimer targetDate={shp.eta} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Live Activity Feed */}
          <Card title="Live Activity" subtitle="Real-time operational logs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-border">
                {shipments.flatMap(s => s.timeline.map(l => ({ ...l, shipmentId: s.id })))
                  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                  .slice(0, 4)
                  .map((log) => (
                    <div key={`${log.shipmentId}-${log.id}`} className="relative pl-8 group">
                      <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-primary z-10 group-hover:scale-125 transition-transform" />
                      <div>
                        <p className="text-sm font-semibold">{log.action}</p>
                        <p className="text-xs text-foreground/50 mt-0.5">{log.user} • <FormattedTime date={log.timestamp} /></p>
                      </div>
                    </div>
                  ))}
              </div>
              <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-border hidden md:block">
                {shipments.flatMap(s => s.timeline.map(l => ({ ...l, shipmentId: s.id })))
                  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                  .slice(4, 8)
                  .map((log) => (
                    <div key={`${log.shipmentId}-${log.id}`} className="relative pl-8 group">
                      <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-primary z-10 group-hover:scale-125 transition-transform" />
                      <div>
                        <p className="text-sm font-semibold">{log.action}</p>
                        <p className="text-xs text-foreground/50 mt-0.5">{log.user} • <FormattedTime date={log.timestamp} /></p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

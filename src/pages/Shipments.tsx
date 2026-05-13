import { useState } from 'react';
import { useOps } from '../context/OpsContext';
import { Card, StatusBadge, Badge, FormattedDate, RiskBadge, CountdownTimer } from '../components/ui-shared';
import { 
  Search, 
  Filter, 
  Calendar,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateRiskScore } from '../lib/utils';

export default function ShipmentsPage() {
  const { shipments, drivers } = useOps();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredShipments = shipments.filter(s => 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Shipments</h2>
          <p className="text-foreground/50">Manage and track all operational shipments</p>
        </div>
      </div>

      <div className="flex gap-4 items-center bg-surface border border-border p-2 rounded-xl">
        <div className="flex-1 flex items-center gap-2 px-3">
          <Search className="w-5 h-5 text-foreground/30" />
          <input 
            type="text" 
            placeholder="Search by ID or Client..." 
            className="bg-transparent border-none outline-none w-full text-sm py-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 hover:bg-foreground/5 rounded-lg text-sm font-medium transition-colors border-l border-border">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs font-semibold text-foreground/40 uppercase tracking-wider bg-foreground/5">
                <th className="py-4 px-6">Shipment ID</th>
                <th className="py-4 px-6">Client</th>
                <th className="py-4 px-6">Route</th>
                <th className="py-4 px-6">Priority</th>
                <th className="py-4 px-6">Risk</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">SLA Countdown</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredShipments.map((shp) => (
                <tr key={shp.id} className="hover:bg-foreground/2 transition-colors group">
                  <td className="py-5 px-6 font-mono text-sm font-medium text-primary">{shp.id}</td>
                  <td className="py-5 px-6">
                    <div className="font-medium">{shp.clientName}</div>
                    <div className="text-xs text-foreground/40">Registered Client</div>
                  </td>
                  <td className="py-5 px-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-foreground/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {shp.pickup.city}
                      </div>
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {shp.destination.city}
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <Badge variant={shp.priority === 'CRITICAL' ? 'error' : shp.priority === 'HIGH' ? 'warning' : 'primary'}>
                      {shp.priority}
                    </Badge>
                  </td>
                  <td className="py-5 px-6">
                    <RiskBadge risk={calculateRiskScore(shp, drivers.find(d => d.id === shp.driverId))} />
                  </td>
                  <td className="py-5 px-6"><StatusBadge status={shp.status} /></td>
                  <td className="py-5 px-6">
                    {shp.status !== 'DELIVERED' ? (
                      <CountdownTimer targetDate={shp.eta} />
                    ) : (
                      <div className="flex items-center gap-2 text-sm text-foreground/40">
                        <Calendar className="w-3.5 h-3.5" />
                        <FormattedDate date={shp.eta} />
                      </div>
                    )}
                  </td>
                  <td className="py-5 px-6 text-right">
                    <Link to={`/shipments/${shp.id}`} className="inline-flex items-center gap-1 text-primary hover:underline text-sm font-medium">
                      Details <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

import { useOps } from '../context/OpsContext';
import { Card, Badge, FormattedDate } from '../components/ui-shared';
import { Truck, ShieldAlert } from 'lucide-react';

export default function FleetPage() {
  const { vehicles } = useOps();

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Vehicle Fleet</h2>
        <p className="text-foreground/50">Asset health and deployment status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <Card key={vehicle.id} className="relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-foreground/5 rounded-2xl">
                <Truck className="w-8 h-8 text-foreground/40" />
              </div>
              <Badge variant={vehicle.status === 'ACTIVE' ? 'success' : vehicle.status === 'MAINTENANCE' ? 'error' : 'neutral'}>
                {vehicle.status}
              </Badge>
            </div>

            <div className="mb-6">
              <h4 className="text-2xl font-bold">{vehicle.plateNumber}</h4>
              <p className="text-foreground/50 font-medium">{vehicle.model} • {vehicle.type}</p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-foreground/30 uppercase mb-1.5">
                  <span>Fuel Level</span>
                  <span>{vehicle.fuelLevel}%</span>
                </div>
                <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${vehicle.fuelLevel}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-foreground/5 rounded-xl">
                  <p className="text-[10px] font-bold text-foreground/30 uppercase mb-1">Maintenance</p>
                  <p className="text-xs font-bold"><FormattedDate date={vehicle.lastMaintenance} /></p>
                </div>
                <div className="p-3 bg-foreground/5 rounded-xl">
                  <p className="text-[10px] font-bold text-foreground/30 uppercase mb-1">Assigned</p>
                  <p className="text-xs font-bold text-primary">{vehicle.assignedShipmentId || 'IDLE'}</p>
                </div>
              </div>
            </div>

            {vehicle.status === 'MAINTENANCE' && (
              <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-black text-white bg-red-500 px-2 py-1 rounded-full animate-pulse">
                <ShieldAlert className="w-3 h-3" /> URGENT
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

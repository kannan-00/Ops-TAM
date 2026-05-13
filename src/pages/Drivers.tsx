import { useState } from 'react';
import { useOps } from '../context/OpsContext';
import { Card, Badge } from '../components/ui-shared';
import { Phone, Star } from 'lucide-react';
import { DriverScorecard } from '../components/DriverScorecard';
import {type Driver } from '../types';

export default function DriversPage() {
  const { drivers } = useOps();
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Driver Fleet</h2>
        <p className="text-foreground/50">Performance monitoring and availability</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map((driver) => (
          <Card key={driver.id} className="hover:scale-[1.02] transition-transform">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <img src={driver.avatar} alt={driver.name} className="w-14 h-14 rounded-xl object-cover" />
                <div>
                  <h4 className="font-bold text-lg">{driver.name}</h4>
                  <div className="flex items-center gap-1 text-secondary">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-sm font-bold">{driver.performanceScore}</span>
                  </div>
                </div>
              </div>
              <Badge variant={driver.availability === 'AVAILABLE' ? 'success' : 'warning'}>
                {driver.availability.replace('_', ' ')}
              </Badge>
            </div>
            
            <div className="space-y-3 py-4 border-t border-border mt-4">
              <div className="flex justify-between text-sm">
                <span className="text-foreground/40 font-medium">Contact</span>
                <span className="font-semibold flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {driver.phone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground/40 font-medium">Active Trip</span>
                <span className="font-semibold text-primary">{driver.currentShipmentId || 'None'}</span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedDriver(driver)}
              className="w-full mt-4 py-2 bg-foreground/5 hover:bg-primary/10 hover:text-primary rounded-xl text-sm font-bold transition-all"
            >
              View Analytics
            </button>
          </Card>
        ))}
      </div>

      {selectedDriver && (
        <DriverScorecard 
          driver={selectedDriver} 
          onClose={() => setSelectedDriver(null)} 
        />
      )}
    </div>
  );
}

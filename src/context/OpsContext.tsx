import React, { createContext, useContext, useState } from 'react';
import type { Shipment, Driver, Vehicle, Alert, Task, ShipmentStatus } from '../types';
import { MOCK_SHIPMENTS, MOCK_DRIVERS, MOCK_VEHICLES, MOCK_ALERTS, MOCK_TASKS } from '../lib/mockData';

interface OpsContextType {
  shipments: Shipment[];
  drivers: Driver[];
  vehicles: Vehicle[];
  alerts: Alert[];
  tasks: Task[];
  updateShipmentStatus: (shipmentId: string, status: ShipmentStatus, user: string) => void;
  assignDriver: (shipmentId: string, driverId: string, vehicleId: string) => void;
  addActivity: (shipmentId: string, action: string, user: string, details?: string) => void;
  resolveAlert: (alertId: string) => void;
  createTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
}

const OpsContext = createContext<OpsContextType | undefined>(undefined);

export const OpsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shipments, setShipments] = useState<Shipment[]>(MOCK_SHIPMENTS);
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_VEHICLES);
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);

  const addActivity = (shipmentId: string, action: string, user: string, details?: string) => {
    setShipments(prev => prev.map(s => {
      if (s.id === shipmentId) {
        const newLog = {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toISOString(),
          action,
          user,
          details
        };
        return { ...s, timeline: [newLog, ...s.timeline] };
      }
      return s;
    }));
  };

  const updateShipmentStatus = (shipmentId: string, status: ShipmentStatus, user: string) => {
    setShipments(prev => prev.map(s => {
      if (s.id === shipmentId) {
        return { ...s, status };
      }
      return s;
    }));

    addActivity(shipmentId, `Status updated to ${status}`, user);

    if (status === 'DELAYED') {
      const newAlert: Alert = {
        id: `ALT-${Math.floor(Math.random() * 1000)}`,
        shipmentId,
        type: 'DELAY',
        severity: 'WARNING',
        message: `Shipment ${shipmentId} has been marked as DELAYED.`,
        timestamp: new Date().toISOString(),
        resolved: false
      };
      setAlerts(prev => [newAlert, ...prev]);
    }
  };

  const assignDriver = (shipmentId: string, driverId: string, vehicleId: string) => {
    const driverName = drivers.find(d => d.id === driverId)?.name || 'Unknown Driver';
    
    setShipments(prev => prev.map(s => {
      if (s.id === shipmentId) {
        return { ...s, driverId, vehicleId, status: 'ASSIGNED' };
      }
      return s;
    }));

    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) return { ...d, availability: 'ON_TRIP', currentShipmentId: shipmentId };
      return d;
    }));

    setVehicles(prev => prev.map(v => {
      if (v.id === vehicleId) return { ...v, status: 'ACTIVE', assignedShipmentId: shipmentId };
      return v;
    }));

    addActivity(shipmentId, 'Driver Assigned', 'Dispatcher', `Assigned to ${driverName}`);
  };

  const resolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, resolved: true } : a));
  };

  const createTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: `TSK-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  return (
    <OpsContext.Provider value={{
      shipments,
      drivers,
      vehicles,
      alerts,
      tasks,
      updateShipmentStatus,
      assignDriver,
      addActivity,
      resolveAlert,
      createTask
    }}>
      {children}
    </OpsContext.Provider>
  );
};

export const useOps = () => {
  const context = useContext(OpsContext);
  if (context === undefined) {
    throw new Error('useOps must be used within an OpsProvider');
  }
  return context;
};

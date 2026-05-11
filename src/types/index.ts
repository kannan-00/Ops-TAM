export type ShipmentStatus = 'PENDING' | 'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELAYED' | 'DELIVERED';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Location {
  name: string;
  city: string;
  country: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details?: string;
}

export interface Shipment {
  id: string;
  clientId: string;
  clientName: string;
  pickup: Location;
  destination: Location;
  priority: Priority;
  status: ShipmentStatus;
  eta: string;
  driverId?: string;
  vehicleId?: string;
  notes?: string;
  timeline: ActivityLog[];
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  availability: 'AVAILABLE' | 'ON_TRIP' | 'OFF_DUTY';
  currentShipmentId?: string;
  performanceScore: number;
  avatar: string;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  model: string;
  type: 'TRUCK' | 'VAN' | 'BIKE';
  status: 'ACTIVE' | 'MAINTENANCE' | 'IDLE';
  assignedShipmentId?: string;
  lastMaintenance: string;
  fuelLevel: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  assignedTo?: string;
  createdAt: string;
}

export interface Alert {
  id: string;
  shipmentId?: string;
  type: 'DELAY' | 'MAINTENANCE' | 'APPROVAL' | 'ISSUE';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  message: string;
  timestamp: string;
  resolved: boolean;
}

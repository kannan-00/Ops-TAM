import type { Shipment, Driver, Vehicle, Alert, Task } from '../types';

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: 'SHP-90210',
    clientId: 'CL-001',
    clientName: 'Aramco Logistics',
    pickup: { name: 'Dammam Port', city: 'Dammam', country: 'KSA' },
    destination: { name: 'Riyadh Distribution Center', city: 'Riyadh', country: 'KSA' },
    priority: 'HIGH',
    status: 'IN_TRANSIT',
    eta: '2026-05-11T14:30:00Z',
    driverId: 'DRV-001',
    vehicleId: 'VEH-001',
    timeline: [
      { id: '1', timestamp: '2026-05-11T08:00:00Z', action: 'Shipment Created', user: 'Admin' },
      { id: '2', timestamp: '2026-05-11T09:15:00Z', action: 'Driver Assigned', user: 'Admin', details: 'Assigned to Ahmed Mansour' },
      { id: '3', timestamp: '2026-05-11T10:45:00Z', action: 'Picked Up', user: 'Ahmed Mansour' },
    ]
  },
  {
    id: 'SHP-90211',
    clientId: 'CL-002',
    clientName: 'Noon.com',
    pickup: { name: 'Dubai JAFZA', city: 'Dubai', country: 'UAE' },
    destination: { name: 'Abu Dhabi Hub', city: 'Abu Dhabi', country: 'UAE' },
    priority: 'CRITICAL',
    status: 'DELAYED',
    eta: '2026-05-11T12:00:00Z',
    driverId: 'DRV-002',
    vehicleId: 'VEH-002',
    timeline: [
      { id: '1', timestamp: '2026-05-11T07:30:00Z', action: 'Shipment Created', user: 'System' },
      { id: '2', timestamp: '2026-05-11T08:00:00Z', action: 'Picked Up', user: 'Sara Ali' },
      { id: '3', timestamp: '2026-05-11T11:00:00Z', action: 'Traffic Alert', user: 'System', details: 'Heavy traffic on E11' },
    ]
  },
  {
    id: 'SHP-90212',
    clientId: 'CL-003',
    clientName: 'Almarai',
    pickup: { name: 'Jeddah Factory', city: 'Jeddah', country: 'KSA' },
    destination: { name: 'Medina Outlet', city: 'Medina', country: 'KSA' },
    priority: 'MEDIUM',
    status: 'PENDING',
    eta: '2026-05-12T09:00:00Z',
    timeline: [
      { id: '1', timestamp: '2026-05-11T10:00:00Z', action: 'Shipment Created', user: 'Admin' },
    ]
  }
];

export const MOCK_DRIVERS: Driver[] = [
  {
    id: 'DRV-001',
    name: 'Ahmed Mansour',
    phone: '+966 50 123 4567',
    availability: 'ON_TRIP',
    currentShipmentId: 'SHP-90210',
    performanceScore: 4.8,
    avatar: 'https://i.pravatar.cc/150?u=ahmed'
  },
  {
    id: 'DRV-002',
    name: 'Sara Ali',
    phone: '+971 50 987 6543',
    availability: 'ON_TRIP',
    currentShipmentId: 'SHP-90211',
    performanceScore: 4.9,
    avatar: 'https://i.pravatar.cc/150?u=sara'
  },
  {
    id: 'DRV-003',
    name: 'Khalid Ibrahim',
    phone: '+974 55 555 5555',
    availability: 'AVAILABLE',
    performanceScore: 4.5,
    avatar: 'https://i.pravatar.cc/150?u=khalid'
  }
];

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'VEH-001',
    plateNumber: 'KSA-1234',
    model: 'Mercedes-Benz Actros',
    type: 'TRUCK',
    status: 'ACTIVE',
    assignedShipmentId: 'SHP-90210',
    lastMaintenance: '2026-04-01',
    fuelLevel: 75
  },
  {
    id: 'VEH-002',
    plateNumber: 'UAE-5678',
    model: 'Ford Transit',
    type: 'VAN',
    status: 'ACTIVE',
    assignedShipmentId: 'SHP-90211',
    lastMaintenance: '2026-04-15',
    fuelLevel: 40
  },
  {
    id: 'VEH-003',
    plateNumber: 'QAT-9012',
    model: 'Isuzu NPR',
    type: 'TRUCK',
    status: 'MAINTENANCE',
    lastMaintenance: '2026-05-10',
    fuelLevel: 10
  }
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: 'ALT-001',
    shipmentId: 'SHP-90211',
    type: 'DELAY',
    severity: 'CRITICAL',
    message: 'Shipment SHP-90211 is delayed due to traffic.',
    timestamp: '2026-05-11T11:05:00Z',
    resolved: false
  },
  {
    id: 'ALT-002',
    type: 'MAINTENANCE',
    severity: 'WARNING',
    message: 'Vehicle VEH-003 requires immediate engine check.',
    timestamp: '2026-05-11T09:30:00Z',
    resolved: false
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 'TSK-001',
    title: 'Review Dammam Port delay',
    description: 'Investigate the 2-hour delay at Dammam Port customs.',
    priority: 'HIGH',
    status: 'OPEN',
    createdAt: '2026-05-11T08:30:00Z'
  },
  {
    id: 'TSK-002',
    title: 'Approve new vehicle onboarding',
    description: 'Verify documents for the new Hino fleet.',
    priority: 'MEDIUM',
    status: 'IN_PROGRESS',
    createdAt: '2026-05-11T10:00:00Z'
  }
];

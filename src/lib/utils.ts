import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
import type { Shipment, Driver } from '../types';

export function calculateRiskScore(shipment: Shipment, driver?: Driver): 'LOW' | 'MEDIUM' | 'HIGH' {
  if (shipment.status === 'DELIVERED') return 'LOW';
  
  if (shipment.priority === 'CRITICAL' && (shipment.status === 'DELAYED' || (driver && driver.performanceScore < 75))) {
    return 'HIGH';
  }
  
  if (shipment.status === 'DELAYED' || (driver && driver.performanceScore < 85) || shipment.priority === 'HIGH') {
    return 'MEDIUM';
  }
  
  return 'LOW';
}

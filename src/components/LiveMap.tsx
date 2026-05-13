import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Truck } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

// Fix for default marker icons in Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIconRetina,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Truck Icon
const truckIconMarkup = renderToStaticMarkup(
  <div className="bg-primary p-1.5 rounded-lg shadow-lg border-2 border-white transform -rotate-45">
    <Truck className="w-5 h-5 text-white" />
  </div>
);

const truckIcon = L.divIcon({
  html: truckIconMarkup,
  className: 'custom-truck-icon',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const CITIES = {
  DUBAI: [25.2048, 55.2708] as [number, number],
  RIYADH: [24.7136, 46.6753] as [number, number],
  KUWAIT: [29.3759, 47.9774] as [number, number],
  DAMMAM: [26.4207, 50.0888] as [number, number],
  MUSCAT: [23.5859, 58.4059] as [number, number],
  ABU_DHABI: [24.4539, 54.3773] as [number, number],
};

const ROUTES = [
  { from: CITIES.DUBAI, to: CITIES.RIYADH, label: 'DXB → RUH' },
  { from: CITIES.KUWAIT, to: CITIES.DAMMAM, label: 'KWI → DMM' },
  { from: CITIES.RIYADH, to: CITIES.DAMMAM, label: 'RUH → DMM' },
  { from: CITIES.DUBAI, to: CITIES.MUSCAT, label: 'DXB → MCT' },
];

const AnimatedTruck = ({ from, to }: { from: [number, number], to: [number, number] }) => {
  const [pos, setPos] = useState<[number, number]>(from);
  
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 0.005;
      if (progress > 1) progress = 0;
      
      const lat = from[0] + (to[0] - from[0]) * progress;
      const lng = from[1] + (to[1] - from[1]) * progress;
      setPos([lat, lng]);
    }, 50);
    
    return () => clearInterval(interval);
  }, [from, to]);

  return <Marker position={pos} icon={truckIcon} />;
};

export const LiveMap = () => {
  return (
    <div className="h-[500px] w-full rounded-2xl overflow-hidden border border-border shadow-inner relative group">
      <div className="absolute top-4 left-4 z-[1000] bg-surface/80 backdrop-blur-md p-3 rounded-xl border border-border shadow-lg">
        <h4 className="font-bold text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Live Control Tower
        </h4>
        <p className="text-[10px] text-foreground/50 uppercase tracking-wider font-bold mt-1">GCC Regional Monitoring</p>
      </div>

      <MapContainer 
        center={[25.5, 52.0]} 
        zoom={6} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        {ROUTES.map((route, i) => (
          <React.Fragment key={i}>
            <Polyline 
              positions={[route.from, route.to]} 
              pathOptions={{ color: 'var(--primary)', weight: 2, dashArray: '5, 10', opacity: 0.3 }} 
            />
            <AnimatedTruck from={route.from} to={route.to} />
          </React.Fragment>
        ))}

        {Object.entries(CITIES).map(([name, pos]) => (
          <Marker key={name} position={pos as [number, number]}>
            <Popup>
              <div className="p-1">
                <p className="font-bold text-sm">{name.replace('_', ' ')}</p>
                <p className="text-xs text-foreground/60">Operational Hub</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

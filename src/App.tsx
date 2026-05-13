import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { OpsProvider, useOps } from './context/OpsContext';
import { ThemeProvider } from './components/ThemeProvider';
import { WhatsAppPanel } from './components/WhatsAppPanel';

// Pages
import Dashboard from './pages/Dashboard';
import Shipments from './pages/Shipments';
import Drivers from './pages/Drivers';
import Fleet from './pages/Fleet';
import Tasks from './pages/Tasks';
import Analytics from './pages/Analytics';
import ShipmentDetails from './pages/ShipmentDetails';

function AppContent() {
  const { shipments } = useOps();
  const [whatsApp, setWhatsApp] = useState<{ isOpen: boolean; shipmentId: string; status: string }>({
    isOpen: false,
    shipmentId: '',
    status: ''
  });

  // Simulate WhatsApp notification when a shipment becomes DELAYED
  useEffect(() => {
    const delayedShipment = shipments.find(s => s.status === 'DELAYED');
    if (delayedShipment && !whatsApp.isOpen) {
      setWhatsApp({
        isOpen: true,
        shipmentId: delayedShipment.id,
        status: 'DELAYED'
      });
    }
  }, [shipments]);

  // Expose toggle to window for demo purposes
  useEffect(() => {
    (window as any).toggleWhatsApp = () => {
      setWhatsApp(prev => ({
        ...prev,
        isOpen: !prev.isOpen,
        shipmentId: prev.shipmentId || shipments[0].id,
        status: prev.status || shipments[0].status
      }));
    };
  }, [shipments]);

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.05),transparent_50%)] pointer-events-none" />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/shipments" element={<Shipments />} />
          <Route path="/shipments/:id" element={<ShipmentDetails />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </main>
      <WhatsAppPanel 
        isOpen={whatsApp.isOpen} 
        onClose={() => setWhatsApp(prev => ({ ...prev, isOpen: false }))} 
        shipmentId={whatsApp.shipmentId}
        status={whatsApp.status}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider>
        <OpsProvider>
          <AppContent />
        </OpsProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;

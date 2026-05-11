import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { OpsProvider } from './context/OpsContext';
import { ThemeProvider } from './components/ThemeProvider';

// Pages
import Dashboard from './pages/Dashboard';
import Shipments from './pages/Shipments';
import Drivers from './pages/Drivers';
import Fleet from './pages/Fleet';
import Tasks from './pages/Tasks';
import Analytics from './pages/Analytics';
import ShipmentDetails from './pages/ShipmentDetails';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <OpsProvider>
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
          </div>
        </OpsProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;

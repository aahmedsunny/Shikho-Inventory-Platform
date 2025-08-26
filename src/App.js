import React, { useState } from 'react';
import InventoryDashboard from './components/InventoryDashboard';
import InventoryAssignment from './components/InventoryAssignment';
import InventoryAllocation from './components/InventoryAllocation';
import AllocationScreen from './components/AllocationScreen';
import SalesTrackingAgents from './components/SalesTrackingAgents';
import SimpleSalesTracking from './components/SimpleSalesTracking';
import SettlementWorkflow from './components/SettlementWorkflow';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const views = {
    dashboard: { name: 'Dashboard', component: InventoryDashboard },
    assignment: { name: 'Inventory Assignment', component: InventoryAssignment },
    allocation: { name: 'Inventory Allocation', component: InventoryAllocation },
    allocationScreen: { name: 'Allocation Screen', component: AllocationScreen },
    salesTracking: { name: 'Sales Tracking', component: SalesTrackingAgents },
    simpleSales: { name: 'Simple Sales', component: SimpleSalesTracking },
    settlement: { name: 'Settlement', component: SettlementWorkflow }
  };

  const CurrentComponent = views[currentView].component;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Shikho Platform</h1>
            </div>
            <nav className="flex space-x-4 overflow-x-auto">
              {Object.entries(views).map(([key, view]) => (
                <button
                  key={key}
                  onClick={() => setCurrentView(key)}
                  className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
                    currentView === key
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {view.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <CurrentComponent />
      </main>
    </div>
  );
}

export default App;

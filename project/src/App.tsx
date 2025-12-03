import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import Dashboard from './screens/Dashboard';
import BriefCreate from './screens/BriefCreate';
import CreativeStudio from './screens/CreativeStudio';
import WorkflowDashboard from './screens/WorkflowDashboard';
import Analytics from './screens/Analytics';
import LaunchReadiness from './screens/LaunchReadiness';

function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('dashboard');

  // This would normally be handled by a router
  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'briefCreate':
        return <BriefCreate />;
      case 'creativeStudio':
        return <CreativeStudio />;
      case 'workflowDashboard':
        return <WorkflowDashboard />;
      case 'analytics':
        return <Analytics />;
      case 'launchReadiness':
        return <LaunchReadiness />;
      default:
        return <Dashboard />;
    }
  };

  // Add buttons to navigate between screens for the prototype
  const NavigationButtons = () => (
    <div className="fixed bottom-4 right-4 bg-white p-2 rounded-lg shadow-lg z-50 border border-gray-200">
      <div className="grid grid-cols-2 gap-2">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className={`px-3 py-1.5 text-xs rounded-md ${currentScreen === 'dashboard' ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
        >
          Dashboard
        </button>
        <button 
          onClick={() => setCurrentScreen('briefCreate')}
          className={`px-3 py-1.5 text-xs rounded-md ${currentScreen === 'briefCreate' ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
        >
          Brief Intake
        </button>
        <button 
          onClick={() => setCurrentScreen('creativeStudio')}
          className={`px-3 py-1.5 text-xs rounded-md ${currentScreen === 'creativeStudio' ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
        >
          Creative Editor
        </button>
        <button 
          onClick={() => setCurrentScreen('workflowDashboard')}
          className={`px-3 py-1.5 text-xs rounded-md ${currentScreen === 'workflowDashboard' ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
        >
          Workflow
        </button>
        <button 
          onClick={() => setCurrentScreen('analytics')}
          className={`px-3 py-1.5 text-xs rounded-md ${currentScreen === 'analytics' ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
        >
          Analytics
        </button>
        <button 
          onClick={() => setCurrentScreen('launchReadiness')}
          className={`px-3 py-1.5 text-xs rounded-md ${currentScreen === 'launchReadiness' ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
        >
          Launch
        </button>
      </div>
    </div>
  );

  return (
    <Layout>
      {renderScreen()}
      <NavigationButtons />
    </Layout>
  );
}

export default App;
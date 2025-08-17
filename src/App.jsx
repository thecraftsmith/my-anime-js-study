import { useState } from 'react'
import Navbar from './components/Navbar'
import DataModel from './components/DataModel'
import Animation from './components/Animation'
import Reports from './components/Reports'
import ReportsDetails from './components/ReportsDetails'

function App() {
  const [currentView, setCurrentView] = useState('home')

  // Special handling for DataModel and ReportsDetails which have their own navigation
  if (currentView === 'datamodel') {
    return <DataModel />
  }

  if (currentView === 'reports-details') {
    return <ReportsDetails />
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onNavigate={setCurrentView} currentView={currentView} />
      
      {currentView === 'home' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-8 text-gray-800">Welcome to CBI Data Platform</h1>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div 
                onClick={() => setCurrentView('reports')}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <h2 className="text-xl font-semibold mb-4 text-blue-600">Reports</h2>
                <p className="text-gray-600">View and manage your reports with real-time KPI tracking.</p>
              </div>
              <div 
                onClick={() => setCurrentView('datamodel')}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <h2 className="text-xl font-semibold mb-4 text-blue-600">Data Model</h2>
                <p className="text-gray-600">Design and manage your data models with our intuitive interface.</p>
              </div>
              <div 
                onClick={() => setCurrentView('reports-details')}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <h2 className="text-xl font-semibold mb-4 text-blue-600">KPI Dashboard</h2>
                <p className="text-gray-600">Monitor real-time KPIs with animated visualizations.</p>
              </div>
            </div>
          </div>
        </main>
      )}
      
      {currentView === 'reports' && <Reports />}
      {currentView === 'animation' && <Animation />}
    </div>
  )
}

export default App
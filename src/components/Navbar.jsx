import { useState } from 'react'

function Navbar({ onNavigate, currentView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavigate = (view) => {
    onNavigate(view)
    setMobileMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 
              className="text-2xl font-bold text-gray-800 cursor-pointer" 
              onClick={() => handleNavigate('home')}
            >
              CBI Data
            </h1>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigate('home')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'home' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigate('reports')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'reports' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Reports
            </button>
            <button 
              onClick={() => handleNavigate('reports-details')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'reports-details' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              KPI Dashboard
            </button>
            <button 
              onClick={() => handleNavigate('datamodel')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'datamodel' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Data Model
            </button>
            <button 
              onClick={() => handleNavigate('animation')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'animation' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Animation
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <span className="sr-only">Open main menu</span>
              {!mobileMenuOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button 
              onClick={() => handleNavigate('home')}
              className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                currentView === 'home' ? 'text-blue-600 bg-gray-100' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigate('reports')}
              className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                currentView === 'reports' ? 'text-blue-600 bg-gray-100' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              }`}
            >
              Reports
            </button>
            <button 
              onClick={() => handleNavigate('reports-details')}
              className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                currentView === 'reports-details' ? 'text-blue-600 bg-gray-100' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              }`}
            >
              KPI Dashboard
            </button>
            <button 
              onClick={() => handleNavigate('datamodel')}
              className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                currentView === 'datamodel' ? 'text-blue-600 bg-gray-100' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              }`}
            >
              Data Model
            </button>
            <button 
              onClick={() => handleNavigate('animation')}
              className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                currentView === 'animation' ? 'text-blue-600 bg-gray-100' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              }`}
            >
              Animation
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
import { useState } from 'react'

function DataModel() {
  const [activeFilter, setActiveFilter] = useState('Domain')
  const [selectedDomain, setSelectedDomain] = useState(null)
  const [selectedLayer, setSelectedLayer] = useState(null)
  const [selectedType, setSelectedType] = useState(null)
  const [selectedAnalyst, setSelectedAnalyst] = useState(null)

  const domains = [
    { id: 'commercial', name: 'Commercial', icon: '🏪', connected: 3, total: 8 },
    { id: 'manufacturing', name: 'Manufacturing & Supply Chain', icon: '⚙️', connected: 5, total: 12 },
    { id: 'finance', name: 'Finance', icon: '💰', connected: 7, total: 10 },
    { id: 'projects', name: 'Projects', icon: '📊', connected: 2, total: 6 },
    { id: 'hr', name: 'Human Resources', icon: '👥', connected: 4, total: 9 },
    { id: 'rd', name: 'Research & Development', icon: '🔬', connected: 6, total: 11 }
  ]

  const layers = [
    { id: 'semantic', name: 'Semantic Model & Apps', icon: '🎯', connected: 12, total: 18 },
    { id: 'gold', name: 'Gold', icon: '🥇', connected: 8, total: 15 },
    { id: 'silver', name: 'Silver', icon: '🥈', connected: 15, total: 22 },
    { id: 'bronze', name: 'Bronze', icon: '🥉', connected: 20, total: 30 }
  ]

  const types = [
    { id: 'apps', name: 'Applications', icon: '📱', connected: 8, total: 12 },
    { id: 'reports', name: 'Reports', icon: '📈', connected: 15, total: 24 },
    { id: 'dashboards', name: 'Dashboards', icon: '📊', connected: 10, total: 18 },
    { id: 'dataasset', name: 'Data Assets', icon: '🗄️', connected: 22, total: 35 }
  ]

  const analysts = [
    { id: 'stephen', name: 'Stephen Epstein', initials: 'SE', connected: 12, total: 20 },
    { id: 'matthew', name: 'Matthew Bosch', initials: 'MB', connected: 8, total: 15 },
    { id: 'james', name: 'James Van Sistine', initials: 'JV', connected: 10, total: 18 },
    { id: 'isaiah', name: 'Isaiah Norton', initials: 'IN', connected: 6, total: 12 },
    { id: 'nadson', name: 'Nadson de Jesus', initials: 'NJ', connected: 14, total: 22 }
  ]

  const dataAssets = [
    { id: 1, name: 'Customer360', type: 'report', connected: true, domain: 'commercial', layer: 'gold' },
    { id: 2, name: 'Sales_Dashboard', type: 'dashboard', connected: true, domain: 'commercial', layer: 'semantic' },
    { id: 3, name: 'Inventory_Tracker', type: 'app', connected: false, domain: 'manufacturing', layer: 'silver' },
    { id: 4, name: 'Revenue_Analysis', type: 'report', connected: true, domain: 'finance', layer: 'gold' },
    { id: 5, name: 'HR_Portal', type: 'app', connected: false, domain: 'hr', layer: 'semantic' },
    { id: 6, name: 'Project_Timeline', type: 'dashboard', connected: false, domain: 'projects', layer: 'silver' },
    { id: 7, name: 'Research_DB', type: 'dataasset', connected: true, domain: 'rd', layer: 'bronze' },
    { id: 8, name: 'Supply_Chain_Opt', type: 'app', connected: true, domain: 'manufacturing', layer: 'gold' },
    { id: 9, name: 'Finance_Reports', type: 'report', connected: false, domain: 'finance', layer: 'silver' },
    { id: 10, name: 'Employee_Analytics', type: 'dashboard', connected: true, domain: 'hr', layer: 'semantic' },
    { id: 11, name: 'Product_Catalog', type: 'dataasset', connected: false, domain: 'commercial', layer: 'bronze' },
    { id: 12, name: 'Quality_Control', type: 'report', connected: true, domain: 'manufacturing', layer: 'gold' }
  ]

  const getFilterOptions = () => {
    switch (activeFilter) {
      case 'Domain':
        return domains
      case 'Layer':
        return layers
      case 'Type':
        return types
      case 'Analyst':
        return analysts
      default:
        return []
    }
  }

  const DataAssetCard = ({ asset }) => {
    const typeIcons = {
      app: '📱',
      report: '📈',
      dashboard: '📊',
      dataasset: '🗄️'
    }

    return (
      <div className="relative group flex flex-col">
        <div className={`
          relative rounded-lg h-24 w-full transition-all duration-300 cursor-pointer
          flex items-center justify-center
          ${asset.connected 
            ? 'bg-gradient-to-br from-blue-50 to-indigo-100 shadow-md hover:shadow-xl hover:scale-105 border border-blue-200' 
            : 'bg-gray-300 opacity-30 hover:opacity-50'
          }
        `}>
          {asset.connected && (
            <div className="absolute top-1 right-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          )}
          
          <span className="text-3xl">{typeIcons[asset.type]}</span>
          
          {asset.connected && (
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
          )}
        </div>
        
        <div className="mt-1 text-center">
          <h3 className={`text-xs font-medium truncate px-1 ${asset.connected ? 'text-gray-700' : 'text-gray-400'}`}>
            {asset.connected ? asset.name : ''}
          </h3>
          {asset.connected && (
            <div className="mt-0.5 flex justify-center gap-0.5">
              <span className="text-[10px] bg-blue-100 text-blue-700 px-1 py-0.5 rounded">
                {asset.layer}
              </span>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🗂️</span>
                <h1 className="text-xl font-bold text-gray-800">Data Catalog</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                  L1
                </button>
                <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                  ◀
                </button>
              </div>

              <div className="flex gap-4 border-b-2 border-gray-200">
                {['Domain', 'Layer', 'Type', 'Analyst'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`
                      pb-2 px-2 text-sm font-medium transition-all
                      ${activeFilter === filter 
                        ? 'text-blue-600 border-b-2 border-blue-600 -mb-0.5' 
                        : 'text-gray-600 hover:text-gray-800'
                      }
                    `}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                  ▶
                </button>
                <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
                  R1
                </button>
              </div>
            </div>

            <div className="bg-gray-800 text-white px-4 py-2 rounded-lg">
              <div className="text-2xl font-bold">
                {dataAssets.filter(a => a.connected).length} / {dataAssets.length}
              </div>
              <div className="text-xs">Connected</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {getFilterOptions().map((option) => (
            <div key={option.id} className="border-b pb-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-2xl">{option.icon || option.initials}</span>
                <h2 className="text-lg font-semibold text-gray-800">{option.name}</h2>
                <span className="text-sm text-gray-500">
                  {option.connected} / {option.total}
                </span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                {Array.from({ length: Math.min(8, option.total) }).map((_, index) => {
                  const isConnected = index < option.connected
                  const mockAsset = {
                    id: `${option.id}-${index}`,
                    name: isConnected ? `Asset_${index + 1}` : '',
                    type: ['app', 'report', 'dashboard', 'dataasset'][index % 4],
                    connected: isConnected,
                    domain: option.id,
                    layer: ['gold', 'silver', 'bronze', 'semantic'][index % 4]
                  }
                  return <DataAssetCard key={mockAsset.id} asset={mockAsset} />
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-4 mt-8">
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            L2 Previous
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            R2 Next
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <span>🔌</span>
            Current Asset
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
            <span>✨</span>
            Connect "New"
          </button>
        </div>
      </div>
    </div>
  )
}

export default DataModel
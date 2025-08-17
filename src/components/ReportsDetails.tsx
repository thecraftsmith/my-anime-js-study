import { useEffect, useState, useCallback } from 'react';
import { KpiCard } from './KpiCard';
import { ThemeToggle } from './ThemeToggle';
import { demoKpis, KpiCard as KpiCardType } from '../types/kpi';
import { mountCards } from '../utils/animations';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function ReportsDetails() {
  const [kpis, setKpis] = useState<KpiCardType[]>(demoKpis);
  const [searchTerm, setSearchTerm] = useState('');
  const prefersReducedMotion = usePrefersReducedMotion();

  // Filter KPIs based on search
  const filteredKpis = kpis.filter(kpi =>
    kpi.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    kpi.subtitle?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mount animation
  useEffect(() => {
    const timer = setTimeout(() => {
      mountCards('.kpi-card', prefersReducedMotion);
    }, 50);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  // Simulate data refresh
  const refreshData = useCallback(() => {
    setKpis(prevKpis => 
      prevKpis.map(kpi => ({
        ...kpi,
        value: kpi.value + Math.floor(Math.random() * 20 - 10),
        connections: Math.max(0, Math.min(100, kpi.connections + Math.floor(Math.random() * 10 - 5))),
        upstream: Math.max(0, kpi.upstream + Math.floor(Math.random() * 3 - 1)),
        downstream: Math.max(0, kpi.downstream + Math.floor(Math.random() * 3 - 1)),
        trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'flat' as 'up' | 'down' | 'flat'
      }))
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                KPI Dashboard
              </h1>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Real-time metrics
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Search input */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter KPIs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                />
                <svg
                  className="absolute left-3 top-2.5 w-5 h-5 text-gray-400 dark:text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              {/* Refresh button */}
              <button
                onClick={refreshData}
                className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                aria-label="Refresh data"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>

              {/* Theme toggle */}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats summary */}
        <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                System Overview
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Monitoring {filteredKpis.length} key performance indicators
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Connections</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {filteredKpis.reduce((sum, kpi) => sum + kpi.connections, 0)}
              </p>
            </div>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredKpis.map((kpi, index) => (
            <KpiCard key={kpi.id} data={kpi} index={index} />
          ))}
        </div>

        {/* Empty state */}
        {filteredKpis.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h-.01M12 12v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
              No KPIs found
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try adjusting your search filter
            </p>
          </div>
        )}
      </main>

      {/* Live region for screen readers */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {filteredKpis.length} KPIs displayed
      </div>
    </div>
  );
}
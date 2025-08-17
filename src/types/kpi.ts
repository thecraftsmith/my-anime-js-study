export type KpiCard = {
  id: string;
  title: string;        // e.g., "Sales Orders"
  subtitle?: string;    // e.g., "Last 24h"
  value: number;        // primary metric
  unit?: string;        // e.g., "%"
  upstream: number;     // count of upstream deps
  downstream: number;   // count of downstream deps
  connections: number;  // used to drive indicator dot state
  trend?: "up" | "down" | "flat";
};

export const demoKpis: KpiCard[] = [
  { id: "k1", title: "Active Pipelines", subtitle: "Last 24h", value: 128, upstream: 12, downstream: 37, connections: 74, trend: "up" },
  { id: "k2", title: "Failed Jobs", subtitle: "Last 24h", value: 5, upstream: 4, downstream: 18, connections: 22, trend: "down" },
  { id: "k3", title: "Avg. Latency", subtitle: "ms", value: 243, upstream: 9, downstream: 31, connections: 65, trend: "flat" },
  { id: "k4", title: "Throughput", subtitle: "rows/min", value: 15340, upstream: 7, downstream: 28, connections: 51, trend: "up" },
  { id: "k5", title: "Success Rate", subtitle: "%", value: 98.7, unit: "%", upstream: 15, downstream: 42, connections: 89, trend: "up" },
  { id: "k6", title: "Active Users", subtitle: "Current", value: 2341, upstream: 3, downstream: 19, connections: 41, trend: "flat" },
  { id: "k7", title: "Error Rate", subtitle: "%", value: 0.12, unit: "%", upstream: 8, downstream: 23, connections: 31, trend: "down" },
  { id: "k8", title: "Queue Depth", subtitle: "Messages", value: 892, upstream: 11, downstream: 34, connections: 58, trend: "up" }
];
// Mock Plans
export const mockPlans = [
  { id: "plan-1", name: "Silver – Monthly", duration_days: 30, price: 999 },
  { id: "plan-2", name: "Gold – Quarterly", duration_days: 90, price: 2499 },
  { id: "plan-3", name: "Platinum – Half Year", duration_days: 180, price: 4499 },
  { id: "plan-4", name: "Diamond – Annual", duration_days: 365, price: 7999 },
];

// Mock Revenue data for charts (12 months)
export const mockMonthlyRevenue = [
  { month: "Apr", revenue: 42000, pending: 8000 },
  { month: "May", revenue: 55000, pending: 5000 },
  { month: "Jun", revenue: 48000, pending: 12000 },
  { month: "Jul", revenue: 61000, pending: 3000 },
  { month: "Aug", revenue: 73000, pending: 7000 },
  { month: "Sep", revenue: 68000, pending: 9000 },
  { month: "Oct", revenue: 82000, pending: 4000 },
  { month: "Nov", revenue: 91000, pending: 6000 },
  { month: "Dec", revenue: 105000, pending: 2000 },
  { month: "Jan", revenue: 88000, pending: 11000 },
  { month: "Feb", revenue: 79000, pending: 8000 },
  { month: "Mar", revenue: 95000, pending: 5000 },
];

// Mock weight progress for a customer
export const mockWeightProgress = [
  { date: "Jan 1", weight: 92.5 },
  { date: "Jan 8", weight: 91.2 },
  { date: "Jan 15", weight: 90.0 },
  { date: "Jan 22", weight: 89.3 },
  { date: "Feb 1", weight: 88.1 },
  { date: "Feb 8", weight: 87.4 },
  { date: "Feb 15", weight: 86.8 },
  { date: "Feb 22", weight: 86.0 },
  { date: "Mar 1", weight: 85.5 },
];

// Mock attendance (last 30 days check-in counts)
export const mockAttendance = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  checkIns: Math.floor(Math.random() * 30) + 5,
}));

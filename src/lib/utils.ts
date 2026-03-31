export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
}

export function getBMICategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: "Underweight", color: "#4FACFE" };
  if (bmi < 25) return { label: "Normal", color: "#00E676" };
  if (bmi < 30) return { label: "Overweight", color: "#FF9100" };
  return { label: "Obese", color: "#FF1744" };
}

export function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateTxnId(): string {
  return "TXN" + Math.random().toString(36).substr(2, 9).toUpperCase();
}

export function generateQRToken(memberId: string): string {
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 min
  const payload = { memberId, expiresAt };
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export function calculateStreak(logs: { date: string }[]): number {
  if (!logs || logs.length === 0) return 0;
  
  // Sort descending
  const sorted = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let currentCheckDate = today;

  // Check if first entry is today or yesterday (streak still active)
  const firstEntryDate = new Date(sorted[0].date);
  firstEntryDate.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((currentCheckDate.getTime() - firstEntryDate.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays > 1) {
    return 0; // Streak broken
  }

  for (let i = 0; i < sorted.length; i++) {
    const d = new Date(sorted[i].date);
    d.setHours(0, 0, 0, 0);

    const checkDiff = Math.floor((currentCheckDate.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));

    if (checkDiff === 0 || checkDiff === 1) {
      // Continuing the streak
      streak++;
      currentCheckDate = d;
    } else if (checkDiff > 1) {
      // Broken streak
      break;
    }
  }

  return streak;
}

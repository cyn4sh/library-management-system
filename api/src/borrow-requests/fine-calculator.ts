const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const lateMs = returnDate.getTime() - dueDate.getTime();
  if (lateMs <= 0) return 0;
  // A partly late day counts as a full late day
  const daysLate = Math.ceil(lateMs / MS_PER_DAY);
  return daysLate * ratePerDay;
}
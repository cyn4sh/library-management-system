import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const due = new Date('2026-12-01T12:00:00Z');

  it('returns 0 for an on-time return', () => {
    expect(calculateFine(due, new Date('2026-11-30T12:00:00Z'), 100)).toBe(0);
    expect(calculateFine(due, due, 100)).toBe(0);
  });

  it('charges the rate per late day', () => {
    expect(calculateFine(due, new Date('2026-12-04T12:00:00Z'), 100)).toBe(300);
  });

  it('rounds a partly late day up to a full day', () => {
    expect(calculateFine(due, new Date('2026-12-01T18:00:00Z'), 100)).toBe(100);
  });
});
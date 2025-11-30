import { Shift, GroupedShift } from '../types/shift';
import { formatDateLabel, getDateKey, calculateHours } from './dateUtils';

export const groupShiftsByDate = (shifts: Shift[]): GroupedShift[] => {
  const groupedMap = new Map<string, Shift[]>();

  shifts.forEach(shift => {
    const dateKey = getDateKey(shift.startTime);
    if (!groupedMap.has(dateKey)) {
      groupedMap.set(dateKey, []);
    }
    groupedMap.get(dateKey)!.push(shift);
  });

  const grouped: GroupedShift[] = [];

  groupedMap.forEach((shifts, dateKey) => {
    const firstShift = shifts[0];
    const dateLabel = formatDateLabel(firstShift.startTime);
    const totalHours = shifts.reduce(
      (sum, shift) => sum + calculateHours(shift.startTime, shift.endTime),
      0,
    );

    grouped.push({
      dateLabel,
      dateKey,
      shifts: shifts.sort((a, b) => a.startTime - b.startTime),
      totalHours,
    });
  });

  // Sort by date (earliest first)
  return grouped.sort((a, b) => {
    const dateA = new Date(a.shifts[0].startTime);
    const dateB = new Date(b.shifts[0].startTime);
    return dateA.getTime() - dateB.getTime();
  });
};

export const filterBookedShifts = (shifts: Shift[]): Shift[] => {
  return shifts.filter(shift => shift.booked);
};

export const filterShiftsByCity = (
  shifts: Shift[],
  city: string | null,
): Shift[] => {
  if (!city) return shifts;
  return shifts.filter(shift => shift.area === city);
};

export const getAvailableShifts = (shifts: Shift[]): Shift[] => {
  const now = Date.now();
  return shifts.filter(shift => shift.startTime >= now);
};

export const checkShiftOverlap = (shift1: Shift, shift2: Shift): boolean => {
  return (
    (shift1.startTime < shift2.endTime && shift1.endTime > shift2.startTime) ||
    (shift2.startTime < shift1.endTime && shift2.endTime > shift1.startTime)
  );
};

export const hasOverlappingBookedShift = (
  shift: Shift,
  allShifts: Shift[],
): boolean => {
  const bookedShifts = filterBookedShifts(allShifts);
  return bookedShifts.some(bookedShift =>
    checkShiftOverlap(shift, bookedShift),
  );
};

export const getCityShiftCounts = (shifts: Shift[]): Record<string, number> => {
  const counts: Record<string, number> = {};
  shifts.forEach(shift => {
    counts[shift.area] = (counts[shift.area] || 0) + 1;
  });
  return counts;
};

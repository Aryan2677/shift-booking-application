export interface Shift {
  id: string;
  area: string;
  booked: boolean;
  startTime: number;
  endTime: number;
}

export interface GroupedShift {
  dateLabel: string;
  dateKey: string;
  shifts: Shift[];
  totalHours: number;
}

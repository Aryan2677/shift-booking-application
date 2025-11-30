import { get, post } from './utils/httpClient';

export const getAllShifts = () => get('/shifts');

export const getShiftById = (id: string) => get(`/shifts/${id}`);

export const bookShift = (id: string) => post(`/shifts/${id}/book`, {});

export const cancelShift = (id: string) => post(`/shifts/${id}/cancel`, {});

export default {
  getAllShifts,
  getShiftById,
  bookShift,
  cancelShift,
};

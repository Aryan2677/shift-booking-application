import { useState, useEffect, useCallback } from 'react';
import { Shift, GroupedShift } from '../types/shift';
import { getAllShifts, bookShift, cancelShift } from '../service/shiftsApi';
import {
  getAvailableShifts,
  filterShiftsByCity,
  groupShiftsByDate,
  getCityShiftCounts,
} from '../utils/shiftUtils';
import { STRINGS } from '../constants/strings';

interface UseAvailableShiftsReturn {
  shifts: Shift[];
  allShifts: Shift[];
  groupedShifts: GroupedShift[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  selectedCity: string | null;
  cityCounts: Record<string, number>;
  handleBookShift: (id: string) => Promise<void>;
  handleCancelShift: (id: string) => Promise<void>;
  setSelectedCity: (city: string | null) => void;
  refreshShifts: () => Promise<void>;
}

export const useAvailableShifts = (): UseAvailableShiftsReturn => {
  const [allShifts, setAllShifts] = useState<Shift[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const fetchShifts = useCallback(async (isRefreshing = false) => {
    try {
      if (isRefreshing) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const shifts = await getAllShifts();
      setAllShifts(shifts);
    } catch (err) {
      let errorMessage = STRINGS.FAILED_TO_FETCH_SHIFTS;
      if (err instanceof Error) {
        if (err.message.includes(STRINGS.NETWORK_REQUEST_FAILED)) {
          errorMessage = STRINGS.NETWORK_REQUEST_FAILED;
        } else {
          errorMessage = err.message;
        }
      }
      setError(errorMessage);
      console.error(STRINGS.ERROR_FETCHING_SHIFTS, err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const handleBookShift = useCallback(
    async (id: string) => {
      try {
        await bookShift(id);
        await fetchShifts(true);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : STRINGS.FAILED_TO_BOOK_SHIFT;
        setError(errorMessage);
        throw err;
      }
    },
    [fetchShifts],
  );

  const handleCancelShift = useCallback(
    async (id: string) => {
      try {
        await cancelShift(id);
        await fetchShifts(true);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : STRINGS.FAILED_TO_CANCEL_SHIFT;
        setError(errorMessage);
        throw err;
      }
    },
    [fetchShifts],
  );

  const refreshShifts = useCallback(() => {
    return fetchShifts(true);
  }, [fetchShifts]);

  useEffect(() => {
    fetchShifts();
  }, [fetchShifts]);

  // Filter and process shifts
  const availableShifts = getAvailableShifts(allShifts);
  const filteredShifts = filterShiftsByCity(availableShifts, selectedCity);
  const groupedShifts = groupShiftsByDate(filteredShifts);
  const cityCounts = getCityShiftCounts(availableShifts);

  return {
    shifts: filteredShifts,
    allShifts,
    groupedShifts,
    loading,
    error,
    refreshing,
    selectedCity,
    cityCounts,
    handleBookShift,
    handleCancelShift,
    setSelectedCity,
    refreshShifts,
  };
};

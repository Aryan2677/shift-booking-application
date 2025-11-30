import { useState, useEffect, useCallback } from 'react';
import { Shift, GroupedShift } from '../types/shift';
import { getAllShifts, cancelShift } from '../service/shiftsApi';
import { filterBookedShifts, groupShiftsByDate } from '../utils/shiftUtils';
import { STRINGS } from '../constants/strings';

interface UseShiftsReturn {
  shifts: Shift[];
  groupedShifts: GroupedShift[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  handleCancelShift: (id: string) => Promise<void>;
  refreshShifts: () => Promise<void>;
}

export const useShifts = (): UseShiftsReturn => {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const fetchShifts = useCallback(async (isRefreshing = false) => {
    try {
      if (isRefreshing) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const allShifts = await getAllShifts();
      const bookedShifts = filterBookedShifts(allShifts);
      setShifts(bookedShifts);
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

  const groupedShifts = groupShiftsByDate(shifts);

  return {
    shifts,
    groupedShifts,
    loading,
    error,
    refreshing,
    handleCancelShift,
    refreshShifts,
  };
};

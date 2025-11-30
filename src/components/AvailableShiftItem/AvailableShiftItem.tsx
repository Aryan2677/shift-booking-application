import React from 'react';
import { View, Text } from 'react-native';
import { Shift } from '../../types/shift';
import { formatTimeRange } from '../../utils/dateUtils';
import { hasOverlappingBookedShift } from '../../utils/shiftUtils';
import { COLORS } from '../../constants/colors';
import { STRINGS } from '../../constants/strings';
import Button from '../Button/Button';
import { styles } from './AvailableShiftItem.styles';

interface AvailableShiftItemProps {
  shift: Shift;
  allShifts: Shift[];
  onBook: (id: string) => Promise<void>;
  onCancel: (id: string) => Promise<void>;
  isBooking?: boolean;
  isCancelling?: boolean;
}

const AvailableShiftItem: React.FC<AvailableShiftItemProps> = ({
  shift,
  allShifts,
  onBook,
  onCancel,
  isBooking = false,
  isCancelling = false,
}) => {
  const isBooked = shift.booked;
  const isOverlapping =
    !isBooked && hasOverlappingBookedShift(shift, allShifts);
  const isDisabled = isOverlapping || isBooking || isCancelling;

  const handleAction = async () => {
    if (isDisabled) return;

    try {
      if (isBooked) {
        await onCancel(shift.id);
      } else {
        await onBook(shift.id);
      }
    } catch (error) {
      console.error(STRINGS.FAILED_TO_PERFORM_ACTION, error);
    }
  };

  const getStatusText = (): string | null => {
    if (isBooked) return STRINGS.BOOKED;
    if (isOverlapping) return STRINGS.OVERLAPPING;
    return null;
  };

  const getButtonType = (): 'positive' | 'negative' => {
    return isBooked ? 'negative' : 'positive';
  };

  const getButtonTitle = (): string => {
    if (isBooked) return STRINGS.CANCEL;
    return STRINGS.BOOK;
  };

  const statusText = getStatusText();
  const statusColor = isOverlapping ? COLORS.PINK_3 : COLORS.BLUE_2;

  return (
    <View style={styles.container}>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>
          {formatTimeRange(shift.startTime, shift.endTime)}
        </Text>
        {statusText && (
          <Text style={[styles.statusText, { color: statusColor }]}>
            {statusText}
          </Text>
        )}
      </View>
      <Button
        title={getButtonTitle()}
        buttonType={getButtonType()}
        onPress={handleAction}
        disabled={isDisabled}
        loading={isBooking || isCancelling}
      />
    </View>
  );
};

export default AvailableShiftItem;

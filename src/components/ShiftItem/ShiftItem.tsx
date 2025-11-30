import React from 'react';
import { View, Text } from 'react-native';
import { Shift } from '../../types/shift';
import { formatTimeRange, canCancelShift } from '../../utils/dateUtils';
import { styles } from './ShiftItem.styles';
import { STRINGS } from '../../constants/strings';
import Button from '../Button/Button';

interface ShiftItemProps {
  shift: Shift;
  onCancel: (id: string) => Promise<void>;
  isCancelling?: boolean;
}

const ShiftItem: React.FC<ShiftItemProps> = ({
  shift,
  onCancel,
  isCancelling = false,
}) => {
  const canCancel = canCancelShift(shift.startTime);
  const isDisabled = !canCancel || isCancelling;

  const handleCancel = async () => {
    if (!isDisabled) {
      try {
        await onCancel(shift.id);
      } catch (error) {
        console.error(STRINGS.FAILED_TO_CANCEL_SHIFT, error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>
          {formatTimeRange(shift.startTime, shift.endTime)}
        </Text>
        <Text style={styles.areaText}>{shift.area}</Text>
      </View>
      <Button
        title={STRINGS.CANCEL}
        buttonType="negative"
        onPress={handleCancel}
        disabled={isDisabled}
        loading={isCancelling}
      />
    </View>
  );
};

export default ShiftItem;

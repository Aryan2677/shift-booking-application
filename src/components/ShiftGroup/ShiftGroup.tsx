import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { GroupedShift } from '../../types/shift';
import ShiftItem from '../ShiftItem/ShiftItem';
import { styles } from './ShiftGroup.styles';
import { STRINGS } from '../../constants/strings';

interface ShiftGroupProps {
  group: GroupedShift;
  onCancelShift: (id: string) => Promise<void>;
  cancellingIds: Set<string>;
}

const ShiftGroup: React.FC<ShiftGroupProps> = ({
  group,
  onCancelShift,
  cancellingIds,
}) => {
  const formatHours = (hours: number): string => {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    if (minutes === 0) {
      return `${wholeHours} ${STRINGS.HOUR}`;
    }
    return `${wholeHours} ${STRINGS.HOUR} ${minutes} ${STRINGS.MINUTES}`;
  };

  const shiftCount = group.shifts.length;
  const shiftText = shiftCount === 1 ? STRINGS.SHIFT : STRINGS.SHIFTS;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.dateLabel}>{group.dateLabel}</Text>
        <Text style={styles.summary}>
          {shiftCount} {shiftText}, {formatHours(group.totalHours)}
        </Text>
      </View>
      <FlatList
        data={group.shifts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ShiftItem
            shift={item}
            onCancel={onCancelShift}
            isCancelling={cancellingIds.has(item.id)}
          />
        )}
        scrollEnabled={false}
      />
    </View>
  );
};

export default ShiftGroup;

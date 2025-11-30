import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { STRINGS } from '../../constants/strings';
import Header from '../../components/Header/Header';
import ShiftGroup from '../../components/ShiftGroup/ShiftGroup';
import { useShifts } from '../../hooks/useShifts';
import { COLORS } from '../../constants/colors';
import { styles } from './MyShiftsScreen.styles';

const MyShiftsScreen = () => {
  const {
    groupedShifts,
    loading,
    error,
    refreshing,
    handleCancelShift,
    refreshShifts,
  } = useShifts();
  const [cancellingIds, setCancellingIds] = useState<Set<string>>(new Set());

  const handleCancel = async (id: string) => {
    setCancellingIds(prev => new Set(prev).add(id));
    try {
      await handleCancelShift(id);
    } finally {
      setCancellingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  if (loading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={STRINGS.MY_SHIFTS} />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.BLUE_3} />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={STRINGS.MY_SHIFTS} />
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.errorSubtext}>{STRINGS.TRY_AGAIN_LATER}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (groupedShifts.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={STRINGS.MY_SHIFTS} />
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>{STRINGS.NO_BOOKED_SHIFTS}</Text>
          <Text style={styles.emptySubtext}>
            {STRINGS.YOUR_BOOKED_SHIFTS_WILL_APPEAR_HERE}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title={STRINGS.MY_SHIFTS} />
      <FlatList
        data={groupedShifts}
        keyExtractor={item => item.dateKey}
        renderItem={({ item }) => (
          <ShiftGroup
            group={item}
            onCancelShift={handleCancel}
            cancellingIds={cancellingIds}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshShifts}
            tintColor={COLORS.BLUE_3}
          />
        }
      />
    </SafeAreaView>
  );
};

export default MyShiftsScreen;

import React, { useState, useMemo } from 'react';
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
import CityFilter from '../../components/CityFilter/CityFilter';
import AvailableShiftItem from '../../components/AvailableShiftItem/AvailableShiftItem';
import { useAvailableShifts } from '../../hooks/useAvailableShifts';
import { COLORS } from '../../constants/colors';
import { styles } from './AvailableShiftsScreen.styles';

const AvailableShiftsScreen = () => {
  const {
    groupedShifts,
    allShifts,
    loading,
    error,
    refreshing,
    selectedCity,
    cityCounts,
    handleBookShift,
    handleCancelShift,
    setSelectedCity,
    refreshShifts,
  } = useAvailableShifts();

  const [bookingIds, setBookingIds] = useState<Set<string>>(new Set());
  const [cancellingIds, setCancellingIds] = useState<Set<string>>(new Set());

  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(allShifts.map(s => s.area)));
    return uniqueCities.sort();
  }, [allShifts]);

  const handleBook = async (id: string) => {
    setBookingIds(prev => new Set(prev).add(id));
    try {
      await handleBookShift(id);
    } finally {
      setBookingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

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

  const renderShiftItem = ({ item }: { item: any }) => (
    <AvailableShiftItem
      shift={item}
      allShifts={allShifts}
      onBook={handleBook}
      onCancel={handleCancel}
      isBooking={bookingIds.has(item.id)}
      isCancelling={cancellingIds.has(item.id)}
    />
  );

  const renderGroup = ({ item }: { item: any }) => (
    <View style={styles.groupContainer}>
      <View style={styles.groupHeader}>
        <Text style={styles.dateLabel}>{item.dateLabel}</Text>
        <Text style={styles.summary}>
          {item.shifts.length}{' '}
          {item.shifts.length === 1 ? STRINGS.SHIFT : STRINGS.SHIFTS}
        </Text>
      </View>
      <FlatList
        data={item.shifts}
        keyExtractor={shiftItem => shiftItem.id}
        renderItem={renderShiftItem}
        scrollEnabled={false}
      />
    </View>
  );

  if (loading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={STRINGS.AVAILABLE_SHIFTS} />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.BLUE_3} />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={STRINGS.AVAILABLE_SHIFTS} />
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.errorSubtext}>{STRINGS.TRY_AGAIN_LATER}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (groupedShifts.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <Header title={STRINGS.AVAILABLE_SHIFTS} />
        <CityFilter
          cities={cities}
          selectedCity={selectedCity}
          cityCounts={cityCounts}
          onSelectCity={setSelectedCity}
        />
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>
            {selectedCity
              ? STRINGS.NO_SHIFTS_FOR_CITY
              : STRINGS.NO_AVAILABLE_SHIFTS}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title={STRINGS.AVAILABLE_SHIFTS} />
      <CityFilter
        cities={cities}
        selectedCity={selectedCity}
        cityCounts={cityCounts}
        onSelectCity={setSelectedCity}
      />
      <FlatList
        data={groupedShifts}
        keyExtractor={item => item.dateKey}
        renderItem={renderGroup}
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

export default AvailableShiftsScreen;

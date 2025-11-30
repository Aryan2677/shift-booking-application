import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './CityFilter.styles';

interface CityFilterProps {
  cities: string[];
  selectedCity: string | null;
  cityCounts: Record<string, number>;
  onSelectCity: (city: string | null) => void;
}

const CityFilter: React.FC<CityFilterProps> = ({
  cities,
  selectedCity,
  cityCounts,
  onSelectCity,
}) => {
  const handleCityPress = (city: string) => {
    if (selectedCity === city) {
      onSelectCity(null);
    } else {
      onSelectCity(city);
    }
  };

  return (
    <View style={styles.container}>
      {cities.map(city => {
        const isSelected = selectedCity === city;
        const count = cityCounts[city] || 0;

        return (
          <TouchableOpacity
            key={city}
            style={styles.cityButton}
            onPress={() => handleCityPress(city)}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.cityText, isSelected && styles.cityTextSelected]}
            >
              {city} ({count})
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CityFilter;

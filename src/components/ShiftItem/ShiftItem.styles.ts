import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY_3,
  },
  timeContainer: {
    flex: 1,
  },
  timeText: {
    ...TYPOGRAPHY.BODY1,
    color: COLORS.BLUE_2,
  },
  areaText: {
    ...TYPOGRAPHY.BODY2,
    color: COLORS.BLUE_1,
  },
});

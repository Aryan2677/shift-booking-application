import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

export const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: COLORS.GRAY_1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY_3,
  },
  dateLabel: {
    ...TYPOGRAPHY.SUBTITLE2,
    color: COLORS.BLUE_2,
  },
  summary: {
    ...TYPOGRAPHY.BODY2,
    color: COLORS.BLUE_1,
    paddingLeft: 12,
  },
});

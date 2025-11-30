import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  groupContainer: {
    backgroundColor: COLORS.WHITE,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: COLORS.GRAY_1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY_3,
  },
  dateLabel: {
    ...TYPOGRAPHY.SUBTITLE1,
    color: COLORS.BLUE_2,
  },
  summary: {
    ...TYPOGRAPHY.BODY2,
    color: COLORS.BLUE_2,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    ...TYPOGRAPHY.BODY1,
    color: COLORS.PINK_3,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    ...TYPOGRAPHY.BODY2,
    color: COLORS.BLUE_2,
    textAlign: 'center',
  },
  emptyText: {
    ...TYPOGRAPHY.BODY1,
    color: COLORS.BLUE_2,
    textAlign: 'center',
  },
});

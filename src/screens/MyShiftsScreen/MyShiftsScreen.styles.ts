import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    ...TYPOGRAPHY.H3,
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
    ...TYPOGRAPHY.H3,
    color: COLORS.BLUE_2,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    ...TYPOGRAPHY.BODY2,
    color: COLORS.BLUE_1,
    textAlign: 'center',
  },
});

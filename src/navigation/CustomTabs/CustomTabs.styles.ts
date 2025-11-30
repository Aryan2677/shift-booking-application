import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.GRAY_2,
    borderTopWidth: 1,
    borderTopColor: COLORS.GRAY_3,
    paddingVertical: 16,
    paddingHorizontal: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContentActive: {},
  label: {
    ...TYPOGRAPHY.SUBTITLE2,
    color: COLORS.BLUE_2,
  },
  labelActive: {
    color: COLORS.BLUE_3,
  },
});

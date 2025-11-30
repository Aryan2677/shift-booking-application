import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

export const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buttonNegative: {
    borderColor: COLORS.PINK_3,
  },
  buttonDisabled: {
    borderColor: COLORS.GRAY_3,
  },
  buttonPositive: {
    borderColor: COLORS.GREEN_3,
  },
  buttonText: {
    ...TYPOGRAPHY.BUTTON,
  },
  buttonTextNegative: {
    color: COLORS.PINK_3,
  },
  buttonTextDisabled: {
    color: COLORS.GRAY_3,
  },
  buttonTextPositive: {
    color: COLORS.GREEN_3,
  },
});

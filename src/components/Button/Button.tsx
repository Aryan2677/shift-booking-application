import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { COLORS } from '../../constants/colors';
import { styles } from './Button.styles';

export type ButtonType = 'positive' | 'negative';

interface ButtonProps {
  title: string;
  buttonType: ButtonType;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

const getButtonStyle = (
  buttonType: ButtonType,
  isDisabled: boolean,
): ViewStyle[] => {
  if (isDisabled) {
    return [styles.button, styles.buttonDisabled];
  }
  switch (buttonType) {
    case 'negative':
      return [styles.button, styles.buttonNegative];
    case 'positive':
      return [styles.button, styles.buttonPositive];
    default:
      return [styles.button];
  }
};

const getButtonTextStyle = (
  buttonType: ButtonType,
  isDisabled: boolean,
): TextStyle[] => {
  if (isDisabled) {
    return [styles.buttonText, styles.buttonTextDisabled];
  }
  switch (buttonType) {
    case 'negative':
      return [styles.buttonText, styles.buttonTextNegative];
    case 'positive':
      return [styles.buttonText, styles.buttonTextPositive];
    default:
      return [styles.buttonText];
  }
};

const Button: React.FC<ButtonProps> = ({
  title,
  buttonType,
  onPress,
  disabled = false,
  loading = false,
}) => {
  const isNegative = buttonType === 'negative';
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={getButtonStyle(buttonType, isDisabled)}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={isNegative ? COLORS.PINK_3 : COLORS.GREEN_3}
        />
      ) : (
        <Text style={getButtonTextStyle(buttonType, isDisabled)}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;

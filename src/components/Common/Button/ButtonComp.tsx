import React, {memo} from 'react';
import {
  ActivityIndicator,
  TouchableOpacity,
  View,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';

import {Text16} from '../Text/Text';
import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {AntDesign} from '../../../shared/vectorIcons';

interface ButtonCompProps extends TouchableOpacityProps {
  hide?: boolean;
  loading?: boolean;
  disabled?: boolean;
  btnName?: string;
  textColor?: string;
  color?: string;
  styleBtn?: ViewStyle;
  styleTxt?: TextStyle;
  rowStyle?: ViewStyle;
  icon?: React.ReactNode;
  rightIcon?: boolean;
}

const ButtonComp: React.FC<ButtonCompProps> = ({
  hide,
  loading,
  disabled,
  btnName,
  textColor,
  color,
  styleBtn,
  styleTxt,
  rowStyle,
  icon,
  rightIcon,
  onPress,
  ...rest
}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);

  if (hide) {
    return null;
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={StyleSheet.flatten([styles.btn, styleBtn])}
      onPress={onPress}
      disabled={disabled || loading}
      {...rest}>
      {loading ? (
        <ActivityIndicator size="small" color={color || COLORS.White} />
      ) : (
        <View style={[styles.row, rowStyle]}>
          {icon}
          <Text16
            textStyle={[
              styles.btnTxt,
              styleTxt,
              {color: textColor || COLORS.White},
            ]}>
            {btnName}
          </Text16>
          {rightIcon && (
            <AntDesign name={'arrowright'} size={24} color={COLORS.White} />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(ButtonComp);

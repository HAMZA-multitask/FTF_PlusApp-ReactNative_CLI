import React, {useState, useEffect, useRef} from 'react';
import {TouchableWithoutFeedback, Animated, ViewStyle} from 'react-native';
import {createStyles} from './styles';

interface CustomSwitchProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  activeColor?: string;
  inactiveColor?: string;
  disabled?: boolean;
  switchWidth?: number;
  switchHeight?: number;
  circleSize?: number;
  circleColor?: string;
  style?: ViewStyle;
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value = false,
  onValueChange,
  activeColor = '#99EEEE',
  inactiveColor = '#ababab26',
  disabled = false,
  switchWidth = 45,
  switchHeight = 18,
  circleSize = 18,
  circleColor = '#18BCB4',
  style,
}) => {
  const [switchValue, setSwitchValue] = useState<boolean>(value);
  const circlePosition = new Animated.Value(value ? 1 : 0);
  const circlePositionRef = useRef(circlePosition);

  const circleTopOffset = (switchHeight - circleSize) / 2;

  const circlePositionInterpolate = circlePosition.interpolate({
    inputRange: [0, 1],
    outputRange: [0, switchWidth - circleSize],
  });

  const backgroundColorInterpolate = circlePosition.interpolate({
    inputRange: [0, 1],
    outputRange: [inactiveColor, activeColor],
  });

  const styles = createStyles({
    backgroundColorInterpolate,
    switchWidth,
    switchHeight,
    disabled,
    circleSize,
    circleTopOffset,
    circleColor,
    circlePositionInterpolate,
  });

  useEffect(() => {
    setSwitchValue(value);
    Animated.timing(circlePositionRef.current, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const handleToggle = (): void => {
    if (disabled) return;

    const newValue = !switchValue;
    setSwitchValue(newValue);

    Animated.timing(circlePosition, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();

    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handleToggle}>
      <Animated.View style={[styles.container, style]}>
        <Animated.View style={styles.circle} />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default CustomSwitch;

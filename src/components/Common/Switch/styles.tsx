import {Animated, StyleSheet} from 'react-native';

interface StylesParams {
  backgroundColorInterpolate: Animated.AnimatedInterpolation<string | number>;
  switchWidth: number;
  switchHeight: number;
  disabled: boolean;
  circleSize: number;
  circleTopOffset: number;
  circleColor: string;
  circlePositionInterpolate: Animated.AnimatedInterpolation<string | number>;
}

export const createStyles = ({
  backgroundColorInterpolate,
  switchWidth,
  switchHeight,
  disabled,
  circleSize,
  circleTopOffset,
  circleColor,
  circlePositionInterpolate,
}: StylesParams) =>
  StyleSheet.create({
    container: {
      padding: 0,
      justifyContent: 'center',
      position: 'relative',
      //@ts-ignore
      backgroundColor: backgroundColorInterpolate,
      width: switchWidth,
      height: switchHeight,
      opacity: disabled ? 0.5 : 1,
      borderRadius: switchHeight / 2,
    },
    circle: {
      width: circleSize,
      height: circleSize,
      borderRadius: circleSize / 2,
      backgroundColor: circleColor,
      position: 'absolute',
      top: circleTopOffset,
      transform: [{translateX: circlePositionInterpolate}],
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.2,
      shadowRadius: 2.5,
      elevation: 3,
    },
  });

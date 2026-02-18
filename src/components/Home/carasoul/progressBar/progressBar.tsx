import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  DimensionValue,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {Fonts} from '../../../../shared/theme';

interface ProgressBarProps {
  progress?: number;
  width?: DimensionValue;
  height?: number;
  filledColor?: string;
  unfilledColor?: string;
  borderColor?: string;
  borderWidth?: number;
  labelText?: string;
  labelColor?: string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress = 0.5,
  width = '100%',
  height = 32,
  filledColor = '#FF6B8A',
  unfilledColor = 'yellow',
  borderColor = '#CCCCCC',
  borderWidth = 0,
  labelText = 'March 2025',
  labelColor = '#FFFFFF',
  borderRadius = 16,
  style,
  labelStyle,
}) => {
  // Ensure progress is between 0 and 1
  const normalizedProgress = Math.min(Math.max(progress, 0), 1);

  return (
    <View
      style={[
        styles.progressContainer,
        {
          width,
          height,
          borderRadius,
          backgroundColor: unfilledColor,
          borderWidth,
          borderColor,
        },
        style,
      ]}>
      <View
        style={[
          styles.filledPortion,
          {
            width: `${normalizedProgress * 100}%`,
            height: '100%',
            borderRadius,
            backgroundColor: filledColor,
          },
        ]}>
        <Text style={[styles.labelText, {color: labelColor}, labelStyle]}>
          {labelText}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  progressContainer: {
    overflow: 'hidden',
    position: 'relative',
    alignSelf: 'center',
  },
  filledPortion: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 10,
    fontFamily: Fonts.Regular,
    position: 'absolute',
    right: 15,
    textAlign: 'right',
  },
});

export default ProgressBar;

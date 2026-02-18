import React from 'react';
import {View, StyleSheet} from 'react-native';
import Svg, {Circle, Path} from 'react-native-svg';

interface GraditudeMoodCircleProps {
  moodPercentage?: number;
  gratitudePercentage?: number;
  size?: number;
  gratitudeColor?: string;
  moodColor?: string;
  strokeWidth?: number;
}

const GraditudeMoodCircle: React.FC<GraditudeMoodCircleProps> = ({
  moodPercentage = 60,
  gratitudePercentage = 40,
  size = 100,
  gratitudeColor = '#18BCB4',
  moodColor = '#effafa',
  strokeWidth = 0,
}) => {
  const total = moodPercentage + gratitudePercentage;
  if (total !== 100) {
    moodPercentage = (moodPercentage / total) * 100;
    gratitudePercentage = (gratitudePercentage / total) * 100;
  }

  const center = size / 2;
  const radius = size / 2 - strokeWidth;
  const moodAngle = (moodPercentage / 100) * 360;

  const createArc = (startAngle: number, endAngle: number): string => {
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill={gratitudeColor}
          stroke={strokeWidth ? '#CCCCCC' : 'none'}
          strokeWidth={strokeWidth}
        />
        <Path
          d={createArc(0, moodAngle)}
          fill={moodColor}
          stroke={strokeWidth ? '#CCCCCC' : 'none'}
          strokeWidth={strokeWidth}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GraditudeMoodCircle;

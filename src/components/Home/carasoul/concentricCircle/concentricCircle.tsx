import React from 'react';
import Svg, {Circle, G, Path} from 'react-native-svg';
import {useTheme} from '../../../../shared/theme';
import {View} from 'react-native';

type Macros = {
  protein: number;
  fats: number;
  carbs: number;
};

type Colors = {
  protein: string;
  fats: string;
  carbs: string;
};

type Props = {
  caloriesPercent?: number;
  waterPercent?: number;
  macros?: Macros;
};

const ConcentricProgress: React.FC<Props> = ({
  caloriesPercent = 80,
  waterPercent = 60,
  macros = {protein: 40, fats: 30, carbs: 50},
}) => {
  const size = 80;
  const center = size / 2;
  const strokeWidth = 5;

  const COLORS = useTheme();

  const CALORIES_RADIUS = 30;
  const MACROS_RADIUS = CALORIES_RADIUS - strokeWidth - 3;
  const WATER_RADIUS = MACROS_RADIUS - strokeWidth - 3;

  const createCircleWithBackground = (
    radius: number,
    percent: number,
    activeColor: string,
  ) => {
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    return (
      <>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={COLORS.PrimaryLightest}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={activeColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </>
    );
  };

  const renderMacroArcs = (
    radius: number,
    stroke: number,
    percentages: Macros,
    colors: Colors,
  ) => {
    let startAngle = -90;

    const createArc = (percent: number, color: string) => {
      if (percent <= 0) return null;

      const angle = (percent / 100) * 360;
      const endAngle = startAngle + angle;
      const largeArc = angle > 180 ? 1 : 0;

      const x1 = center + radius * Math.cos((Math.PI * startAngle) / 180);
      const y1 = center + radius * Math.sin((Math.PI * startAngle) / 180);
      const x2 = center + radius * Math.cos((Math.PI * endAngle) / 180);
      const y2 = center + radius * Math.sin((Math.PI * endAngle) / 180);

      const d = `
        M ${x1} ${y1}
        A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
      `;

      startAngle = endAngle;

      return (
        <Path
          key={`${color}-${percent}`}
          d={d}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
        />
      );
    };

    return (
      <>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={COLORS.PrimaryLightest}
          strokeWidth={stroke}
          fill="none"
        />
        {createArc(percentages.protein, colors.protein)}
        {createArc(percentages.fats, colors.fats)}
        {createArc(percentages.carbs, colors.carbs)}
      </>
    );
  };

  return (
    <View style={{marginTop: -20, marginRight: -8}}>
      <Svg height={size} width={size} style={{alignSelf: 'flex-end'}}>
        <G>
          {createCircleWithBackground(
            CALORIES_RADIUS,
            caloriesPercent,
            COLORS.Primary,
          )}
          {renderMacroArcs(MACROS_RADIUS, strokeWidth, macros, {
            protein: COLORS.BabyPink,
            fats: COLORS.Error,
            carbs: COLORS.LightBlue,
          })}
          {createCircleWithBackground(WATER_RADIUS, waterPercent, COLORS.Blue)}
        </G>
      </Svg>
    </View>
  );
};

export default ConcentricProgress;

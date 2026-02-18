import {View, ViewStyle} from 'react-native';
import React, {ReactNode} from 'react';

type HorizontalViewProps = {
  children: ReactNode;
  backgroundColor?: string;
  borderRadius?: number;
  paddingVertical?: number;
  paddingHorizontal?: number;
  marginTop?: number;
  paddingTop?: number;
  borderWidth?: number;
  justifyContent?: ViewStyle['justifyContent'];
  marginVertical?: number;
  padding?: number;
  width?: number | string;
  borderColor?: string;
  marginBottom?: number;
  marginLeft?: number;
  paddingBottom?: number;
  borderBottomWidth?: number;
  borderStyle?: ViewStyle['borderStyle'];
  alignSelf?: ViewStyle['alignSelf'];
  style?: ViewStyle;
};

const HorizontalView: React.FC<HorizontalViewProps> = ({
  children,
  backgroundColor,
  borderRadius,
  paddingVertical,
  paddingHorizontal,
  marginTop,
  paddingTop,
  borderWidth,
  justifyContent = 'space-between',
  marginVertical,
  padding,
  width,
  borderColor,
  marginBottom,
  marginLeft,
  paddingBottom,
  borderBottomWidth,
  borderStyle,
  alignSelf,
  style,
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent,
        alignItems: 'center',
        alignSelf,
        backgroundColor,
        borderRadius,
        paddingVertical,
        paddingHorizontal,
        marginTop,
        paddingTop,
        borderWidth,
        marginVertical,
        padding,
        width,
        borderColor,
        marginBottom,
        marginLeft,
        paddingBottom,
        borderBottomWidth,
        borderStyle,
        ...style,
      }}>
      {children}
    </View>
  );
};

export default HorizontalView;

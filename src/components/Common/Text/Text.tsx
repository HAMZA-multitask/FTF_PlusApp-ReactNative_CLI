import React from 'react';
import {StyleSheet, Text, TextProps} from 'react-native';
import {Fonts, useTheme} from '../../../shared/theme';

interface CustomTextProps extends TextProps {
  textStyle?: any;
  err?: boolean;
}

export const Text10: React.FC<CustomTextProps> = ({
  textStyle = {},
  err,
  ...rest
}) => {
  const COLORS = useTheme(); // Get theme inside the component

  const styles = getStyles(COLORS); // Generate styles dynamically

  return (
    <Text
      {...rest}
      style={[styles.Text10, textStyle, err && styles.errStyle]}
    />
  );
};

const createTextComponent = (styleKey: keyof ReturnType<typeof getStyles>) => {
  return ({textStyle = {}, ...rest}: CustomTextProps) => {
    const COLORS = useTheme(); // Get theme inside the component
    const styles = getStyles(COLORS); // Generate styles dynamically
    return <Text {...rest} style={[styles[styleKey], textStyle]} />;
  };
};

export const Text11 = createTextComponent('Text11');
export const Text12 = createTextComponent('Text12');
export const Text13 = createTextComponent('Text13');
export const Text14 = createTextComponent('Text14');
export const Text15 = createTextComponent('Text15');
export const Text16 = createTextComponent('Text16');
export const Text17 = createTextComponent('Text17');
export const Text18 = createTextComponent('Text18');
export const Text19 = createTextComponent('Text19');
export const Text20 = createTextComponent('Text20');
export const Text22 = createTextComponent('Text22');
export const Text23 = createTextComponent('Text23');
export const Text24 = createTextComponent('Text24');
export const Text25 = createTextComponent('Text25');
export const Text26 = createTextComponent('Text26');
export const Text28 = createTextComponent('Text28');
export const Text30 = createTextComponent('Text30');
export const Text32 = createTextComponent('Text32');
export const Text34 = createTextComponent('Text34');
export const Text40 = createTextComponent('Text40');

const getStyles = (COLORS: any) =>
  StyleSheet.create({
    Text10: {
      fontSize: 10,
      fontFamily: Fonts.Regular,
    },
    Text11: {
      fontSize: 11,
      fontFamily: Fonts.Regular,
    },
    Text12: {
      fontSize: 12,
      fontFamily: Fonts.Regular,
      fontWeight: '500',
    },
    Text13: {
      fontSize: 13,
      fontFamily: Fonts.Regular,
    },
    Text14: {
      fontSize: 14,
      fontFamily: Fonts.Regular,
    },
    Text15: {
      fontSize: 15,
      fontFamily: Fonts.Regular,
    },
    Text16: {
      fontSize: 16,
      fontFamily: Fonts.Regular,
    },
    Text17: {
      fontSize: 17,
      fontFamily: Fonts.Regular,
    },
    Text18: {
      fontSize: 18,
      fontFamily: Fonts.Regular,
    },
    Text19: {
      fontSize: 19,
      fontFamily: Fonts.Regular,
    },
    Text20: {
      fontSize: 20,
      fontFamily: Fonts.Regular,
    },
    Text22: {
      fontSize: 22,
      fontFamily: Fonts.Regular,
    },
    Text23: {
      fontSize: 23,
      fontFamily: Fonts.Regular,
    },
    Text24: {
      fontSize: 24,
      fontFamily: Fonts.Regular,
    },
    Text25: {
      fontSize: 25,
      fontFamily: Fonts.Regular,
    },
    Text26: {
      fontSize: 26,
      fontFamily: Fonts.Regular,
    },
    Text28: {
      fontSize: 28,
      fontFamily: Fonts.Regular,
    },
    Text30: {
      fontSize: 30,
      fontFamily: Fonts.Regular,
    },
    Text32: {
      fontSize: 32,
      fontFamily: Fonts.Regular,
    },
    Text34: {
      fontSize: 34,
      fontFamily: Fonts.Regular,
    },
    Text40: {
      fontSize: 40,
      fontFamily: Fonts.Regular,
    },
    errStyle: {
      color: COLORS?.Error,
    },
  });

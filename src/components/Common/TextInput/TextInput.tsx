import React, {forwardRef} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  TextInputProps,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import {Text10} from '../Text/Text';
import {Fonts, useTheme} from '../../../shared/theme';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {isIOS} from '../../../utils/platformUtils/platformCheck';

interface TextInputCompProps extends TextInputProps {
  ref1?: React.RefObject<TextInput>;
  label?: string;
  cursorColor?: string;
  phColor?: string;
  inputStyle?: object;
  backgroundColor?: string;
  lines?: number;
  isError?: boolean | string;
  error?: string;
  errStyle?: object;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  containerStyle?: ViewStyle;
  inputContainer?: ViewStyle;
}

const TextInputComp = forwardRef<TextInput, TextInputCompProps>(
  (props, ref) => {
    const {
      maxLength,
      keyboardType,
      disabled = false,
      readOnly = false,
      label,
      multiline = false,
      lines,
      placeholder = 'Enter text',
      phColor,
      onSubmitEditing,
      secureTextEntry = false,
      value,
      onChangeText,
      isError = false,
      error = '',
      errStyle,
      leftIcon,
      rightIcon,
      containerStyle,
      inputContainer,
      cursorColor,
      editable = true,
      onPressIn,
      inputStyle,
      ...restProps
    } = props;

    const COLORS = useTheme();
    const styles = createStyles(COLORS);

    const textInputProps = {
      ref,
      maxLength,
      keyboardType,
      editable: !disabled && !readOnly && editable,
      selectionColor:
        cursorColor || (COLORS.scheme === 'dark' ? COLORS.White : COLORS.Black),
      multiline,
      numberOfLines: lines,
      placeholder,
      placeholderTextColor: phColor || COLORS.DarkGray,
      style: StyleSheet.flatten([styles.inputStyle, inputStyle]),
      onSubmitEditing,
      secureTextEntry,
      value,
      onChangeText,
      ...restProps,
    };

    return (
      <View style={StyleSheet.flatten([styles.container, containerStyle])}>
        {label && <Text10 textStyle={styles.labelStyle}>{label}</Text10>}

        <View
          style={StyleSheet.flatten([styles.inputContainer, inputContainer])}>
          {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}

          {editable === false && onPressIn ? (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={onPressIn}
              style={styles.inputWrapper}>
              <TextInput {...textInputProps} pointerEvents="none" />
            </TouchableOpacity>
          ) : (
            <TextInput {...textInputProps} />
          )}

          {rightIcon && (
            <View style={styles.rightIconContainer}>{rightIcon}</View>
          )}
        </View>

        {isError && (
          <Text10 textStyle={errStyle || styles.errStyle}>{error}</Text10>
        )}
      </View>
    );
  },
);

export default TextInputComp;

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      width: wp('90%'),
      alignSelf: 'center',
      marginBottom: hp('1'),
    },
    labelStyle: {
      marginBottom: hp('0.75'),
      color: COLORS.White,
      fontSize: 16,
    },
    inputContainer: {
      flexDirection: 'row',
      width: wp('90%'),
      paddingHorizontal: wp('1'),
      height: hp('6'),
      alignSelf: 'center',
      borderWidth: 1,
      borderRadius: 8,
      borderColor: COLORS.Border,
      backgroundColor:
        COLORS.scheme === 'dark' ? 'transparent' : COLORS.LightWhite,
      alignItems: 'center',
      overflow: 'hidden',
      marginTop: hp('1'),
    },
    inputWrapper: {
      flex: 1,
    },
    iconContainer: {
      paddingLeft: wp('3'),
      paddingRight: wp('1'),
    },
    rightIconContainer: {
      right: wp('5'),
      position: 'absolute',
    },
    inputStyle: {
      height: isIOS ? hp('5.5') : hp('6.75'),
      fontSize: 14,
      paddingHorizontal: wp('2'),
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray,
      fontFamily: Fonts.Medium,
      maxWidth: wp('63'),
      minWidth: wp('55%'),
    },
    errStyle: {
      marginTop: hp('0.5'),
      color: COLORS.Error,
    },
  });

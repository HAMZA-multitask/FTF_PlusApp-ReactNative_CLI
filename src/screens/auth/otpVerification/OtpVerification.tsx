import {useEffect, useState} from 'react';
import {
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import OTPTextView from 'react-native-otp-textinput';
import {RouteProp} from '@react-navigation/native';
import {useDispatch} from 'react-redux';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {
  BlurEffect,
  ButtonComp,
  HorizontalView,
  ThemeWrapper,
} from '../../../components/Common';
import {Text14, Text15, Text24} from '../../../components/Common/Text/Text';
import {
  formatTimeInSeconds,
  useKeyboardVisibility,
} from '../../../utils/generals';
import {GoBack} from '../../../navigation/rootNavigation';
import OtpSuccessCard from './OtpSuccessCard';
import {setIsLoggedIn} from '../../../store/features/user/userSlice';
import {showToast} from '../../../components/Common/Toast/Toast';
import {
  useSendOtpMutation,
  useVerifyOTPMutation,
} from '../../../store/features/auth/authApiSlice';

const OtpVerification = ({route}: {route: RouteProp<any, any>}) => {
  const colors = useTheme();
  const styles = createStyles(colors);
  const {email} = route.params || {};
  const [timer, setTimer] = useState(60);
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(true);
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);
  const [verifyOTP, verifyOtpStatus] = useVerifyOTPMutation();
  const [sendOtp, sendOtpStatus] = useSendOtpMutation();
  const dispatch = useDispatch();
  const isKeyboardVisible = useKeyboardVisibility();

  useEffect(() => {
    let interval: any;
    if (isRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, timer]);

  const handleSendOtp = async () => {
    try {
      const result = await sendOtp({
        data: {email: email.toLowerCase()},
      }).unwrap();
      console.log('result of send Otp', result);
      showToast(result.message);
    } catch (error: unknown) {
      console.error('Error in sending otp:', error);
      //@ts-ignore
      showToast(error.message);
    }
  };
  const resendOtp = () => {
    setTimer(60);
    setIsRunning(true);
    handleSendOtp();
  };

  const onClose = () => {
    dispatch(setIsLoggedIn(true));
    setIsSuccessVisible(false);
  };
  const handleVerify = async () => {
    try {
      const result = await verifyOTP({
        data: {email: email.toLowerCase(), otp: code},
      }).unwrap();
      showToast(result.message);
      setIsSuccessVisible(true);
    } catch (error: unknown) {
      console.error('Error in otp:', error);
      //@ts-ignore
      showToast(error.message);
    }
  };

  return (
    <ThemeWrapper>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <SafeAreaView style={styles.container}>
          <TouchableOpacity onPress={() => GoBack()} style={{width: 42}}>
            <FastImage
              source={getImage('leftArrow', colors.scheme)}
              style={styles.logo}
              resizeMode={FastImage.resizeMode.contain}
            />
          </TouchableOpacity>

          <View style={{alignItems: 'center'}}>
            <FastImage
              source={getImage('lock', colors.scheme)}
              style={styles.lock}
              resizeMode={FastImage.resizeMode.contain}
            />

            <Text24 textStyle={styles.heading}>OTP Verification</Text24>
            <Text14 textStyle={styles.subHeading}>
              Enter # digits activation code received via Email to this
              <Text14 textStyle={styles.innerTxt}> ({email})</Text14>
            </Text14>

            <OTPTextView
              tintColor={colors.Border}
              offTintColor={colors.Primary}
              //@ts-ignore
              numberOfLines={1}
              placeholder="-"
              placeholderTextColor={colors.DarkGray}
              inputCount={6}
              keyboardType="numeric"
              handleTextChange={setCode}
              containerStyle={{gap: '0.5%'}}
              textInputStyle={styles.roundedTextInput}
            />

            <Text15 textStyle={styles.timer}>
              {formatTimeInSeconds(timer)}
            </Text15>
            <ButtonComp
              btnName="Verify"
              onPress={handleVerify}
              loading={verifyOtpStatus.isLoading}
            />
          </View>

          {!isKeyboardVisible && (
            <HorizontalView style={styles.row}>
              <Text14 textStyle={styles.sendCode}>Didn’t receive code?</Text14>
              {sendOtpStatus.isLoading ? (
                <Text14 textStyle={styles.resendTxt}>Sending...</Text14>
              ) : (
                <Text14 textStyle={styles.resendTxt} onPress={resendOtp}>
                  Resend
                </Text14>
              )}
            </HorizontalView>
          )}

          {isSuccessVisible && (
            <BlurEffect>
              <OtpSuccessCard onClose={onClose} />
            </BlurEffect>
          )}
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ThemeWrapper>
  );
};

export default OtpVerification;

import React, {useState} from 'react';
import {useFormik} from 'formik';
import FastImage from 'react-native-fast-image';
import {Image, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import createStyles from './styles';
import {
  Feather,
  MaterialCommunityIcons,
  MaterialIcons,
  SimpleLineIcons,
} from '../../../shared/vectorIcons';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {
  logInInitialValues,
  logInVSchema,
} from '../../../utils/validations/validationsSchemas';
import {
  Text12,
  Text13,
  Text14,
  Text16,
  Text20,
  Text25,
} from '../../../components/Common/Text/Text';
import {
  HorizontalView,
  TextInputComp,
  ButtonComp,
  DashedLine,
  ThemeWrapper,
} from '../../../components/Common';
import {SocialButtons} from '../../../utils/constants/data/staticData';
import {navigate} from '../../../navigation/rootNavigation';
import CustomSwitch from '../../../components/Common/Switch/Switch';
import BiometricModal from '../../../components/Modals/biometricModal/biometricModal';
import {useLogInMutation} from '../../../store/features/auth/authApiSlice';
import {
  setIsLoggedIn,
  setToken,
  setUserData,
} from '../../../store/features/user/userSlice';
import {useAppDispatch} from '../../../store';
import {showToast} from '../../../components/Common/Toast/Toast';

export default function LogIn() {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [secureTxtEntry, setSecureTxtEntry] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [toggleSwitcch, setToggleSwitch] = useState(true);
  const [showBiometricModal, setShowBiometricModal] = useState(false);
  const [biometricMethod, setBiometricMethod] = useState<
    'fingerprint' | 'faceId'
  >('fingerprint');

  const [logIn, logInProps] = useLogInMutation();
  const dispatch = useAppDispatch();

  const handleFingerprintSelection = () => {
    setBiometricMethod('fingerprint');
  };

  const handleFaceIdSelection = () => {
    setBiometricMethod('faceId');
  };

  const handleBiometric = (biometricMethod: 'fingerprint' | 'faceId') => {
    setShowBiometricModal(true);
    setBiometricMethod(biometricMethod);
  };

  const {handleSubmit, handleChange, values, errors, touched} = useFormik({
    initialValues: logInInitialValues,
    validationSchema: logInVSchema,
    onSubmit: async () => {
      try {
        const result = await logIn({
          data: {
            email: values.email.toLowerCase(),
            password: values.password,
          },
        }).unwrap();

        showToast(result.Message);
        dispatch(setToken(result.access));
        dispatch(setUserData(result.user));
        dispatch(setIsLoggedIn(true));
      } catch (error: unknown) {
        //@ts-ignore
        showToast(error.message);
      }
    },
  });

  return (
    <ThemeWrapper style={styles.wrapper}>
      <View style={styles.container}>
        <FastImage
          source={getImage('logo', COLORS.scheme)}
          style={styles.logo}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text25 textStyle={styles.heading}>Sign in</Text25>
        <LinearGradient
          colors={
            COLORS.scheme === 'dark'
              ? [COLORS.Black, 'transparent', 'transparent']
              : [COLORS.White, COLORS.White]
          }
          style={styles.centeredContainer}>
          <KeyboardAwareScrollView
            contentContainerStyle={{flexGrow: 1}}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            enableOnAndroid={true}>
            <View style={styles.innerContainer}>
              <Text20 textStyle={styles.subHeading}>Welcome Back</Text20>
              <Text12 textStyle={styles.subHeading2}>
                Welcome back to access your account. Make sure you use correct
                information
              </Text12>
              <TextInputComp
                value={values.email}
                onChangeText={handleChange('email')}
                placeholder="Email"
                error={errors.email}
                isError={errors.email && touched.email}
                inputContainer={{marginTop: hp('2')}}
                leftIcon={
                  <Image
                    source={getImage('email')}
                    style={styles.icon}
                    resizeMode="stretch"
                  />
                }
              />

              <TextInputComp
                value={values.password}
                onChangeText={handleChange('password')}
                placeholder="Password"
                error={errors.password}
                isError={errors.password && touched.password}
                secureTextEntry={secureTxtEntry}
                leftIcon={
                  <SimpleLineIcons
                    name="lock"
                    color={COLORS.DarkGray}
                    size={14}
                  />
                }
                rightIcon={
                  <Feather
                    name={secureTxtEntry ? 'eye' : 'eye-off'}
                    color={COLORS.DarkGray}
                    size={16}
                    onPress={() => setSecureTxtEntry(!secureTxtEntry)}
                  />
                }
              />

              <HorizontalView style={{marginTop: hp('1')}}>
                <View />
                {/* <View style={{flexDirection: 'row'}}>
                  <MaterialCommunityIcons
                    name={
                      rememberMe ? 'checkbox-marked' : 'square-rounded-outline'
                    }
                    size={17}
                    onPress={() => setRememberMe(!rememberMe)}
                    color={rememberMe ? COLORS.Primary : COLORS.LightGray}
                  />
                  <Text12 textStyle={styles.label}>Remember Me</Text12>
                </View> */}
                <Text13
                  textStyle={styles.frgtTxt}
                  onPress={() => navigate('forgetPassword')}>
                  Forgot Password ?
                </Text13>
              </HorizontalView>

              <ButtonComp
                btnName="Sign in"
                loading={logInProps.isLoading}
                styleBtn={{marginTop: hp('4')}}
                onPress={() => handleSubmit()}
              />

              <HorizontalView style={styles.biometricRow}>
                <View style={styles.centerRow}>
                  <MaterialIcons
                    name="fingerprint"
                    color={COLORS.Primary}
                    size={28}
                    onPress={() => handleBiometric('fingerprint')}
                  />
                  <Text25
                    textStyle={{
                      color: COLORS.DarkGray,
                      marginHorizontal: wp('1'),
                    }}>
                    |
                  </Text25>
                  <TouchableOpacity onPress={() => handleBiometric('faceId')}>
                    <FastImage
                      source={getImage('faceId')}
                      style={styles.faceId}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </TouchableOpacity>
                  <Text12 textStyle={styles.biometricTxt}>
                    Biometric Login
                  </Text12>
                </View>
                <CustomSwitch
                  value={toggleSwitcch}
                  onValueChange={() => setToggleSwitch(!toggleSwitcch)}
                />
              </HorizontalView>

              <View style={styles.dividerContainer}>
                <DashedLine />
                <Text16 textStyle={styles.dividerText}>Or</Text16>
                <DashedLine />
              </View>

              <BiometricModal
                biometricModal={showBiometricModal}
                setBiometricModal={setShowBiometricModal}
                onFingerprint={handleFingerprintSelection}
                onFaceId={handleFaceIdSelection}
                selectedMethod={biometricMethod}
              />

              <HorizontalView style={styles.socialBtnsRow}>
                {SocialButtons(COLORS).map(item => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      item.id == 'google' && styles.socialIcon,
                      {flexDirection: item?.title ? 'row' : 'column'},
                    ]}>
                    {item.icon}
                    {item?.title && (
                      <Text14 textStyle={styles.googleTxt}>
                        {item?.title}
                      </Text14>
                    )}
                  </TouchableOpacity>
                ))}
              </HorizontalView>
              <HorizontalView style={styles.row}>
                <Text14 textStyle={styles.acntTxt}>Don’t have account?</Text14>
                <Text14
                  textStyle={styles.signUpTxt}
                  onPress={() => navigate('signUp')}>
                  Sign Up
                </Text14>
              </HorizontalView>
            </View>
          </KeyboardAwareScrollView>
        </LinearGradient>
      </View>
    </ThemeWrapper>
  );
}

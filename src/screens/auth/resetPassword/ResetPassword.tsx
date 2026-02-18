import React, {useState} from 'react';
import {useFormik} from 'formik';
import FastImage from 'react-native-fast-image';
import {
  View,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../shared/theme';
import {useAppDispatch} from '../../../store';
import createStyles from './styles';
import {
  resetPasswordInitialValues,
  ResetPasswordVSchema,
} from '../../../utils/validations/validationsSchemas';
import {setIsLoggedIn} from '../../../store/features/user/userSlice';
import {getImage} from '../../../assets/images/images';
import {
  Text12,
  Text14,
  Text20,
  Text25,
} from '../../../components/Common/Text/Text';
import {
  ButtonComp,
  HorizontalView,
  TextInputComp,
  ThemeWrapper,
} from '../../../components/Common';
import {hp} from '../../../utils/dimensions/dimensions';
import {navigate} from '../../../navigation/rootNavigation';
import {Feather, SimpleLineIcons} from '../../../shared/vectorIcons';
import {isAndroid} from '../../../utils/platformUtils/platformCheck';

export default function ResetPassword() {
  const COLORS = useTheme();
  const dispatch = useAppDispatch();
  const styles = createStyles(COLORS);
  const [pswrdSecureTxtEntry, setPswrdSecureTxtEntry] = useState(false);
  const [cPswrdSecureTxtEntry, setCPswrdSecureTxtEntry] = useState(false);

  const {handleSubmit, handleChange, values, errors, touched} = useFormik({
    initialValues: resetPasswordInitialValues,
    validationSchema: ResetPasswordVSchema,
    onSubmit: () => {
      dispatch(setIsLoggedIn(true));
    },
  });

  const lock = (
    <SimpleLineIcons name="lock" color={COLORS.DarkGray} size={14} />
  );

  return (
    <ThemeWrapper style={styles.wrapper}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior="padding"
        keyboardVerticalOffset={isAndroid ? -68 : 0}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <ScrollView contentContainerStyle={{flexGrow: 1}}>
              <FastImage
                source={getImage('logo', COLORS.scheme)}
                style={styles.logo}
                resizeMode={FastImage.resizeMode.contain}
              />
              <View style={styles.bottom}>
                <Text25 textStyle={styles.heading}>Reset Password</Text25>
                <LinearGradient
                  colors={
                    COLORS.scheme === 'dark'
                      ? [COLORS.Black, 'transparent', 'transparent']
                      : [COLORS.White, COLORS.White]
                  }
                  style={styles.centeredContainer}>
                  <View style={styles.innerContainer}>
                    <Text20 textStyle={styles.subHeading}>
                      Reset your Password
                    </Text20>
                    <Text12 textStyle={styles.subHeading2}>
                      Enter the email address associated with your account & we
                      will send you a link to reset your password.
                    </Text12>
                    <TextInputComp
                      value={values.password}
                      onChangeText={handleChange('password')}
                      placeholder="Password"
                      error={errors.password}
                      isError={errors.password && touched.password}
                      secureTextEntry={pswrdSecureTxtEntry}
                      leftIcon={lock}
                      rightIcon={
                        <Feather
                          name={pswrdSecureTxtEntry ? 'eye' : 'eye-off'}
                          color={COLORS.DarkGray}
                          size={16}
                          onPress={() =>
                            setPswrdSecureTxtEntry(!pswrdSecureTxtEntry)
                          }
                        />
                      }
                    />

                    <TextInputComp
                      value={values.confirmPassword}
                      onChangeText={handleChange('confirmPassword')}
                      placeholder="Confirm Password"
                      error={errors.confirmPassword}
                      isError={
                        errors.confirmPassword && touched.confirmPassword
                      }
                      secureTextEntry={cPswrdSecureTxtEntry}
                      leftIcon={lock}
                      rightIcon={
                        <Feather
                          name={cPswrdSecureTxtEntry ? 'eye' : 'eye-off'}
                          color={COLORS.DarkGray}
                          size={16}
                          onPress={() =>
                            setCPswrdSecureTxtEntry(!cPswrdSecureTxtEntry)
                          }
                        />
                      }
                    />

                    <ButtonComp
                      btnName="Continue"
                      styleBtn={{marginTop: hp('2')}}
                      onPress={() => handleSubmit()}
                    />

                    <HorizontalView style={styles.row}>
                      <Text14 textStyle={styles.acntTxt}>Back to </Text14>
                      <Text14
                        textStyle={styles.signInTxt}
                        onPress={() => navigate('logIn')}>
                        Sign In
                      </Text14>
                    </HorizontalView>
                  </View>
                </LinearGradient>
              </View>
            </ScrollView>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </ThemeWrapper>
  );
}

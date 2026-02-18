import React, {useState} from 'react';
import {useFormik} from 'formik';
import FastImage from 'react-native-fast-image';
import {
  Image,
  View,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {hp} from '../../../utils/dimensions/dimensions';
import {
  forgetVSchema,
  frgtPswrdInitialValues,
} from '../../../utils/validations/validationsSchemas';
import {
  Text12,
  Text14,
  Text20,
  Text25,
} from '../../../components/Common/Text/Text';
import {
  HorizontalView,
  TextInputComp,
  ButtonComp,
  ThemeWrapper,
} from '../../../components/Common';
import {navigate} from '../../../navigation/rootNavigation';
import {isAndroid} from '../../../utils/platformUtils/platformCheck';
import {usePasswordResetMutation} from '../../../store/features/auth/authApiSlice';
import {showToast} from '../../../components/Common/Toast/Toast';
import CheckEmailModal from '../../../components/Modals/checkEmailModal/checkEmailModal';

export default function ForgetPassword() {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [passwordReset, passwordResetProps] = usePasswordResetMutation();
  const [checkEmailModal, setCheckEmailModal] = useState(false);
  const {handleSubmit, handleChange, values, errors, touched} = useFormik({
    initialValues: frgtPswrdInitialValues,
    validationSchema: forgetVSchema,

    onSubmit: async () => {
      try {
        const result = await passwordReset({
          data: {
            email: values.email.toLowerCase(),
          },
        }).unwrap();
        console.log('result of forget', result);
        setCheckEmailModal(true);
      } catch (error: unknown) {
        //@ts-ignore
        showToast(error.message);
      }
    },
  });
  return (
    <ThemeWrapper style={styles.wrapper}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={'padding'}
        keyboardVerticalOffset={isAndroid ? -50 : 0}>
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
                      value={values.email}
                      onChangeText={handleChange('email')}
                      placeholder="Email"
                      error={errors.email}
                      isError={errors.email && touched.email}
                      leftIcon={
                        <Image
                          source={getImage('email')}
                          style={styles.icon}
                          resizeMode="stretch"
                        />
                      }
                    />
                    <CheckEmailModal
                      checkEmailModal={checkEmailModal}
                      setCheckEmailModal={setCheckEmailModal}
                    />
                    <ButtonComp
                      btnName="Continue"
                      styleBtn={{marginTop: hp('2')}}
                      onPress={() => handleSubmit()}
                      loading={passwordResetProps.isLoading}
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

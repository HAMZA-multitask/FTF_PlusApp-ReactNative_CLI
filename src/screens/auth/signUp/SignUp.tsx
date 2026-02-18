import React, {useState} from 'react';
import {useFormik} from 'formik';
import FastImage from 'react-native-fast-image';
import {TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CountryPicker, {
  CountryCode,
  DARK_THEME,
} from 'react-native-country-picker-modal';

import createStyles from './styles';
import {Feather} from '../../../shared/vectorIcons';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {hp} from '../../../utils/dimensions/dimensions';
import {
  signUpInitialValues,
  SignUpVSchema,
} from '../../../utils/validations/validationsSchemas';
import {
  Text12,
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
import {
  SignUpInputFields,
  SocialButtons,
} from '../../../utils/constants/data/staticData';
import {navigate} from '../../../navigation/rootNavigation';

export default function SignUp() {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [secureTxtEntry, setSecureTxtEntry] = useState(false);
  const [openCountryPicker, setOpenCountryPicker] = useState(false);
  const [countryCode, setCountryCode] = useState<CountryCode>('PK');
  const [callingCode, setCallingCode] = useState('92');

  const onSelectCountry = (country: any) => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
    setOpenCountryPicker(false);
  };

  const {handleSubmit, handleChange, values, errors, touched} = useFormik({
    initialValues: signUpInitialValues,
    validationSchema: SignUpVSchema,
    onSubmit: () => {
      navigate('personalDetail', {
        signUpValues: {...values, phone: `+${callingCode}` + values.phone},
      });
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

        <Text25 textStyle={styles.heading}>Sign Up</Text25>
        <View style={styles.centeredContainer}>
          <KeyboardAwareScrollView
            contentContainerStyle={{flexGrow: 1}}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <View style={styles.innerContainer}>
              <Text20 textStyle={styles.subHeading}>Create an account</Text20>
              <Text12 textStyle={styles.subHeading2}>
                You are welcome to create new account. Make sure first put the
                information
              </Text12>

              {SignUpInputFields({
                COLORS,
                setOpenCountryPicker,
                callingCode,
              }).map(item => (
                <TextInputComp
                  key={item.name}
                  value={values[item.name]}
                  onChangeText={handleChange(item.name)}
                  placeholder={item.placeholder}
                  error={errors[item.name]}
                  isError={errors[item.name] && touched[item.name]}
                  secureTextEntry={item.isPassword ? secureTxtEntry : false}
                  leftIcon={item.icon}
                  keyboardType={item?.keyboardType}
                  rightIcon={
                    item.isPassword && (
                      <Feather
                        name={secureTxtEntry ? 'eye' : 'eye-off'}
                        color={COLORS.DarkGray}
                        size={16}
                        onPress={() => setSecureTxtEntry(!secureTxtEntry)}
                      />
                    )
                  }
                />
              ))}

              <ButtonComp
                btnName="Continue"
                styleBtn={{marginTop: hp('4')}}
                onPress={() => handleSubmit()}
              />

              <View style={styles.dividerContainer}>
                <DashedLine />
                <Text16 textStyle={styles.dividerText}>Or</Text16>
                <DashedLine />
              </View>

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
                <Text14 textStyle={styles.acntLabel}>
                  Already have an account?
                </Text14>
                <Text14
                  textStyle={styles.signUpTxt}
                  onPress={() => navigate('logIn')}>
                  Sign In
                </Text14>
              </HorizontalView>
            </View>
          </KeyboardAwareScrollView>
          <CountryPicker
            countryCode={countryCode}
            withFilter
            withFlag={false}
            withCallingCode
            withCallingCodeButton
            withCountryNameButton={false}
            withAlphaFilter={false}
            withCloseButton
            renderFlagButton={() => null}
            onSelect={onSelectCountry}
            visible={openCountryPicker}
            onClose={() => setOpenCountryPicker(false)}
            theme={COLORS.scheme === 'dark' ? DARK_THEME : undefined}
          />
        </View>
      </View>
    </ThemeWrapper>
  );
}

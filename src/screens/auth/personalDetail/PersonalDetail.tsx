import React, {useMemo, useState} from 'react';
import {useFormik} from 'formik';
import FastImage from 'react-native-fast-image';
import {TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import createStyles from './styles';
import {MaterialCommunityIcons} from '../../../shared/vectorIcons';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {hp} from '../../../utils/dimensions/dimensions';
import {
  Text10,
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
import {
  citiesByState,
  genders,
  getCheckBoxOptions,
  personalDetailFields,
  SocialButtons,
  states,
} from '../../../utils/constants/data/staticData';
import {navigate} from '../../../navigation/rootNavigation';
import {
  personalDetailInitialValues,
  personalDetailVSchema,
} from '../../../utils/validations/validationsSchemas';
import DatePicker from '../../../components/Common/DatePicker/DatePicker';
import {isAndroid} from '../../../utils/platformUtils/platformCheck';
import {CustomDropdown} from '../../../components/Common/DropDown/DropDown';
import {useSignUpUserMutation} from '../../../store/features/auth/authApiSlice';
import {formatDate} from '../../../utils/generals';
import {showToast} from '../../../components/Common/Toast/Toast';

export default function PersonalDetail({route}: any) {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [feedTerms, setFeedTerms] = useState(false);
  const [receiveLetters, setReceiveLetters] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [signUp, signUpProps] = useSignUpUserMutation();
  const {signUpValues} = route.params;
  const handleDateChange = (_: any, date: Date) => {
    if (isAndroid) {
      setShowDatePicker(false);
    }
    if (date) {
      setSelectedDate(date);
      handleChange('dob')(date.toISOString().split('T')[0]);
    }
  };

  const handleStateChange = (state: string | number): void => {
    setFieldValue('selectedState', state);
    setFieldValue('selectedCity', '');
  };

  const {
    handleSubmit,
    handleChange,
    values,
    errors,
    touched,
    setFieldValue,
    setTouched,
    validateForm,
  } = useFormik({
    initialValues: personalDetailInitialValues,
    validationSchema: personalDetailVSchema,
    onSubmit: async () => {
      const formErrors = await validateForm();
      const hasErrors = Object.keys(formErrors).length > 0;

      if (hasErrors) {
        setTouched({
          selectedState: true,
          selectedCity: true,
          gender: true,
          postalCode: true,
          addressLine: true,
          dob: true,
          age: true,
          height: true,
          weight: true,
        });
        return;
      }

      if (!feedTerms) {
        showToast('Please agree to FTF FEED terms');
        return;
      } else if (!receiveLetters) {
        showToast('Please agree to receive newsletters');
        return;
      }

      try {
        const result = await signUp({
          data: signUpPayload,
        }).unwrap();
        showToast(result.message);
        navigate('otpVerification', {email: signUpValues.email});
      } catch (error: unknown) {
        //@ts-ignore
        showToast(error.message);
      }
    },
  });

  let signUpPayload = {
    first_name: signUpValues.firstName,
    last_name: signUpValues.lastName,
    email: signUpValues.email.toLowerCase(),
    phone_number: signUpValues.phone,
    password: signUpValues.password,
    State: values.selectedState,
    City: values.selectedCity,
    PostalCode: values.postalCode,
    AddressLine1: values.addressLine,
    Gender: values.gender,
    date_of_birth: formatDate(values.dob),
    Country: 'US',
    Age: values.age,
    Height: values.height,
    Weight: values.weight,
  };

  const cityOptions = useMemo(() => {
    if (!values.selectedState) return [];
    return (
      citiesByState[values.selectedState]?.map(city => ({
        label: city,
        value: city,
      })) || []
    );
  }, [values.selectedState]);

  return (
    <ThemeWrapper style={styles.wrapper}>
      <FastImage
        source={getImage('logo', COLORS.scheme)}
        style={styles.logo}
        resizeMode={FastImage.resizeMode.contain}
      />

      <Text25 textStyle={styles.heading}>Personal Details</Text25>
      <LinearGradient
        colors={
          COLORS.scheme === 'dark'
            ? [COLORS.Black, 'transparent', 'transparent']
            : [COLORS.White, COLORS.White]
        }
        style={styles.centeredContainer}>
        <KeyboardAwareScrollView
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <View style={styles.innerContainer}>
            <Text20 textStyle={styles.subHeading}>Profile Setup</Text20>
            <Text12 textStyle={styles.subHeading2}>
              Help us get to know you better by providing your personal and
              address information.
            </Text12>

            <CustomDropdown
              data={states.map(state => ({label: state, value: state}))}
              value={values.selectedState}
              onSelect={state => {
                handleStateChange(state);
                setTouched(prev => ({...prev, selectedState: true}));
              }}
              placeholder="Select a state"
              zIndex={3000}
              iconName="state"
            />
            {touched.selectedState && errors.selectedState && (
              <Text10 textStyle={styles.errStyle}>
                {errors.selectedState}
              </Text10>
            )}

            <CustomDropdown
              data={cityOptions}
              value={values.selectedCity}
              onSelect={city => {
                setFieldValue('selectedCity', city);
                if (city) {
                  setTouched(prev => ({...prev, selectedCity: true}));
                }
              }}
              placeholder={
                values.selectedState
                  ? 'Select a city'
                  : 'Please select a state first'
              }
              disabled={!values.selectedState}
              zIndex={2000}
              iconName="state"
            />
            {touched.selectedCity && errors.selectedCity && (
              <Text10 textStyle={styles.errStyle}>{errors.selectedCity}</Text10>
            )}

            <CustomDropdown
              data={genders}
              value={values.gender}
              onSelect={gender => {
                setFieldValue('gender', gender);
                if (gender) {
                  setTouched(prev => ({...prev, gender: true}));
                }
              }}
              placeholder="Select Gender"
              zIndex={1000}
              iconName="gender"
            />
            {touched.gender && errors.gender && (
              <Text10 textStyle={styles.errStyle}>{errors.gender}</Text10>
            )}

            {personalDetailFields({
              COLORS,
            }).map((item, index) => (
              <TextInputComp
                key={item.name}
                value={values[item.name]}
                onChangeText={
                  item.name === 'gender'
                    ? () => handleChange('gender')
                    : handleChange(item.name)
                }
                placeholder={item.placeholder}
                inputContainer={{marginTop: index == 0 ? hp('2') : hp('1')}}
                error={errors[item.name]}
                isError={errors[item.name] && touched[item.name]}
                leftIcon={item.icon}
                keyboardType={item?.keyboardType}
                onPressIn={
                  item.name === 'dob'
                    ? () => {
                        setShowDatePicker(true);
                      }
                    : undefined
                }
                editable={item.name !== 'dob'}
              />
            ))}
            <DatePicker
              showDatePicker={showDatePicker}
              setShowDatePicker={setShowDatePicker}
              selectedDate={selectedDate}
              handleDateChange={handleDateChange}
            />

            {getCheckBoxOptions({
              feedTerms,
              setFeedTerms,
              receiveLetters,
              setReceiveLetters,
            }).map(({state, label, setter}) => (
              <View key={label} style={styles.checkBoxRow}>
                <MaterialCommunityIcons
                  name={state ? 'checkbox-marked' : 'square-rounded-outline'}
                  size={17}
                  onPress={() => setter(!state)}
                  color={state ? COLORS.Primary : COLORS.LightGray}
                />
                <Text13 textStyle={styles.label}>{label}</Text13>
              </View>
            ))}

            <ButtonComp
              btnName="Sign up"
              styleBtn={{marginTop: hp('4')}}
              onPress={() => handleSubmit()}
              loading={signUpProps.isLoading}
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
                    <Text14 textStyle={styles.googleTxt}>{item?.title}</Text14>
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
      </LinearGradient>
    </ThemeWrapper>
  );
}

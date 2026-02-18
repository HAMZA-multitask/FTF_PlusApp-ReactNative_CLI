import * as Yup from 'yup';
import {
  emailErrMsg,
  emailRegex,
  passwordErrMsg,
  passwordRegex,
} from '../constants/regex/regex';

interface AuthFormValues {
  email: string;
  password: string;
}

interface SignUpFormValues extends AuthFormValues {
  firstName: string;
  lastName: string;
  phone: string;
}

type ResetPasswordValues = {
  password: string;
  confirmPassword: string;
};

type ForgetPasswordValues = {
  email: string;
};

type PersonalDetailValues = {
  addressLine: string;
  postalCode: string;
  gender: string;
  dob: string;
  age: string;
  height: string;
  weight: string;
  selectedState: string;
  selectedCity: string;
};

export const personalDetailInitialValues: PersonalDetailValues = {
  addressLine: '',
  postalCode: '',
  gender: '',
  dob: new Date().toDateString(),
  age: '',
  height: '',
  weight: '',
  selectedState: '',
  selectedCity: '',
};

export const logInInitialValues: AuthFormValues = {
  email: '',
  password: '',
};

export const frgtPswrdInitialValues: ForgetPasswordValues = {
  email: '',
};
export const signUpInitialValues: SignUpFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  phone: '',
};

export const resetPasswordInitialValues: ResetPasswordValues = {
  password: '',
  confirmPassword: '',
};

export const logInVSchema = Yup.object({
  email: Yup.string()
    .label('Email')
    .matches(emailRegex, emailErrMsg)
    .required('Email is required'),
  password: Yup.string()
    .label('Password')
    .matches(passwordRegex, passwordErrMsg)
    .required('Password is required')
    .min(6),
});

export const ResetPasswordVSchema = Yup.object({
  password: Yup.string()
    .label('Password')
    .matches(passwordRegex, passwordErrMsg)
    .required('Password is required')
    .min(6),
  confirmPassword: Yup.string()
    .label('Confirm Password')
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
});

export const SignUpVSchema = Yup.object({
  firstName: Yup.string()
    .label('First Name')
    .required('First Name is required'),
  lastName: Yup.string().label('Last Name').required('Last Name is required'),
  email: Yup.string()
    .label('Email')
    .matches(emailRegex, emailErrMsg)
    .required('Email is required'),
  password: Yup.string()
    .label('Password')
    .matches(passwordRegex, passwordErrMsg)
    .required('Password is required')
    .min(6),
  phone: Yup.number()
    .label('Phone Number')
    .required('Phone Number is required'),
});

export const personalDetailVSchema = Yup.object({
  addressLine: Yup.string()
    .label('Address Line')
    .required('Address Line is required'),

  postalCode: Yup.string()
    .label('Postal Code')
    .required('Postal Code is required'),

  gender: Yup.string().label('Gender').required('Gender is required'),

  dob: Yup.string()
    .label('Date of Birth')
    .required('Date of Birth is required'),

  age: Yup.string()
    .label('Age')
    .required('Age is required')
    .matches(/^\d{1,3}$/, 'Age must be a number up to 3 digits'),

  height: Yup.string()
    .label('Height')
    .required('Height is required')
    .matches(/^(\d{1}|\d{1}\.\d{1})$/, 'Height must be 1 digit or like 5.3'),

  weight: Yup.string()
    .label('Weight')
    .required('Weight is required')
    .matches(
      /^\d{1,3}(\.\d{1,2})?$/,
      'Weight must be up to 3 digits or a valid decimal',
    ),
  selectedState: Yup.string().label('State ').required('State is required'),
  selectedCity: Yup.string().label('City').required('City is required'),
});

export const forgetVSchema = Yup.object({
  email: Yup.string()
    .label('Email')
    .matches(emailRegex, emailErrMsg)
    .required('Email is required'),
});

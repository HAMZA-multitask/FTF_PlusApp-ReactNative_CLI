import {JSX} from 'react';
import {
  personalDetailInitialValues,
  signUpInitialValues,
} from '../../validations/validationsSchemas';
import {KeyboardTypeOptions} from 'react-native';

export interface SignUpInputField extends Omit<PersonalDetailField, 'name'> {
  name: keyof typeof signUpInitialValues;
  isPassword?: boolean;
}

export type SignUpInputFieldsProps = {
  COLORS: any;
  setOpenCountryPicker: (value: boolean) => void;
  callingCode: string;
};

export interface PersonalDetailField {
  name: keyof typeof personalDetailInitialValues;
  placeholder: string;
  icon?: JSX.Element;
  keyboardType?: KeyboardTypeOptions;
}

export type PersonalDetailFieldProps = {
  COLORS: any;
};
export type checkBoxProps = {
  feedTerms: boolean;
  setFeedTerms: (value: boolean) => void;
  receiveLetters: boolean;
  setReceiveLetters: (value: boolean) => void;
};

export type checkBoxReturnValues = {
  state: boolean;
  setter: (value: boolean) => void;
  label: string;
};

export interface StateCityData {
  [state: string]: string[];
}

import FastImage from 'react-native-fast-image';
import {Image, View} from 'react-native';

import {getImage} from '../../../assets/images/images';
import {
  AntDesign,
  Feather,
  Fontisto,
  MaterialIcons,
  SimpleLineIcons,
} from '../../../shared/vectorIcons';
import {hp, wp} from '../../dimensions/dimensions';
import {Text14} from '../../../components/Common/Text/Text';
import {
  checkBoxProps,
  checkBoxReturnValues,
  PersonalDetailField,
  PersonalDetailFieldProps,
  SignUpInputField,
  SignUpInputFieldsProps,
  StateCityData,
} from './types';

export const onBoardData = [
  {
    heading: 'Actively \nTracking',
    image: getImage('onBoard1'),
  },
  {
    heading: 'Goal \nSetting',
    image: getImage('onBoard2'),
  },
  {
    heading: 'Progress \nMonitoring',
    image: getImage('onBoard3'),
  },
];

export const SocialButtons = (COLORS: any) => [
  {
    id: 'google',
    title: 'Continue with Google',
    icon: (
      <FastImage
        source={getImage('google')}
        style={{
          width: 16,
          height: 16,
          marginLeft: wp('2'),
        }}
      />
    ),
  },
  // {
  //   id: 'facebook',
  //   icon: <EvilIcons name="sc-facebook" color={COLORS.RoyalBlue} size={28} />,
  // },
  {
    id: 'apple',
    icon: (
      <AntDesign
        name="apple1"
        color={COLORS.TextColor}
        size={30}
        style={{
          padding: wp('2'),
          borderColor: COLORS.Border,
          borderWidth: 1,
          borderRadius: 25,
        }}
      />
    ),
  },
];

export const SignUpInputFields = ({
  COLORS,
  setOpenCountryPicker,
  callingCode,
}: SignUpInputFieldsProps): SignUpInputField[] => [
  {
    name: 'firstName',
    placeholder: 'First Name',
    icon: (
      <MaterialIcons name="person-outline" color={COLORS.DarkGray} size={18} />
    ),
  },
  {
    name: 'lastName',
    placeholder: 'Last Name',
    icon: (
      <MaterialIcons name="person-outline" color={COLORS.DarkGray} size={18} />
    ),
  },
  {
    name: 'email',
    placeholder: 'Email',
    icon: (
      <Image
        source={getImage('email')}
        style={{width: wp('3.6'), height: hp('1.25')}}
        resizeMode="stretch"
      />
    ),
  },
  {
    name: 'phone',
    placeholder: '000 000 0000',
    icon: (
      <View style={{flexDirection: 'row'}}>
        <Feather name="phone" color={COLORS.DarkGray} size={18} />
        <Text14
          textStyle={{color: COLORS.TextColor}}
          onPress={() => setOpenCountryPicker(true)}>
          {`  (+${callingCode})  `}
          <Text14 textStyle={{color: COLORS.DarkGray}}>|</Text14>
        </Text14>
      </View>
    ),
    keyboardType: 'numeric',
  },
  {
    name: 'password',
    placeholder: 'Password',
    icon: <SimpleLineIcons name="lock" color={COLORS.DarkGray} size={14} />,
    isPassword: true,
  },
];

export const personalDetailFields = ({
  COLORS,
}: PersonalDetailFieldProps): PersonalDetailField[] => [
  {
    name: 'addressLine',
    placeholder: 'Address Line',
    icon: (
      <MaterialIcons name="location-on" color={COLORS.DarkGray} size={18} />
    ),
  },
  {
    name: 'postalCode',
    placeholder: 'Postal Code',
    icon: (
      <MaterialIcons name="location-on" color={COLORS.DarkGray} size={18} />
    ),
  },
  {
    name: 'dob',
    placeholder: 'Your date of birth',
    icon: (
      <Image
        source={getImage('ageOfHistory')}
        style={{width: wp('3.6'), height: hp('1.7')}}
      />
    ),
  },
  {
    name: 'age',
    placeholder: 'Enter your age here...',
    icon: (
      <Image
        source={getImage('age')}
        style={{width: wp('3.6'), height: hp('1.7')}}
      />
    ),
    keyboardType: 'numeric',
  },
  {
    name: 'height',
    placeholder: 'Enter your height here...',
    icon: (
      <Image
        source={getImage('city')}
        style={{width: wp('3.6'), height: hp('1.5')}}
        resizeMode="contain"
      />
    ),
    keyboardType: 'numeric',
  },
  {
    name: 'weight',
    placeholder: 'Enter your weight here...',
    icon: (
      <Image
        source={getImage('weight')}
        style={{width: wp('3.3'), height: hp('1.4')}}
        resizeMode="contain"
      />
    ),
    keyboardType: 'numeric',
  },
];

export const getCheckBoxOptions = ({
  feedTerms,
  setFeedTerms,
  receiveLetters,
  setReceiveLetters,
}: checkBoxProps): checkBoxReturnValues[] => [
  {state: feedTerms, label: 'I agree to FTF FEED terms', setter: setFeedTerms},
  {
    state: receiveLetters,
    label: 'I agree to receive newsletters',
    setter: setReceiveLetters,
  },
];

export const PostButtonsOptions = (COLORS: any) => [
  {
    icon: <Fontisto name={'heart-alt'} size={20} color={COLORS.TextColor} />,
  },
  {
    icon: (
      <Image
        source={getImage('comment')}
        style={{height: 23, width: 25, tintColor: COLORS.TextColor}}
        resizeMode="contain"
      />
    ),
  },
];

export const states = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
];

export const citiesByState: StateCityData = {
  Alabama: ['Birmingham', 'Montgomery', 'Mobile', 'Huntsville', 'Tuscaloosa'],
  Alaska: ['Anchorage', 'Fairbanks', 'Juneau', 'Sitka', 'Ketchikan'],
  Arizona: ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale'],
  Arkansas: [
    'Little Rock',
    'Fort Smith',
    'Fayetteville',
    'Springdale',
    'Jonesboro',
  ],
  California: [
    'Los Angeles',
    'San Francisco',
    'San Diego',
    'Sacramento',
    'San Jose',
  ],
  Colorado: [
    'Denver',
    'Colorado Springs',
    'Aurora',
    'Fort Collins',
    'Lakewood',
  ],
  Connecticut: ['Bridgeport', 'New Haven', 'Hartford', 'Stamford', 'Waterbury'],
  Delaware: ['Wilmington', 'Dover', 'Newark', 'Middletown', 'Smyrna'],
  Florida: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Tallahassee'],
  Georgia: ['Atlanta', 'Savannah', 'Augusta', 'Columbus', 'Macon'],
  Hawaii: ['Honolulu', 'Hilo', 'Kailua', 'Kaneohe', 'Waipahu'],
  Idaho: ['Boise', 'Meridian', 'Nampa', 'Idaho Falls', 'Pocatello'],
  Illinois: ['Chicago', 'Aurora', 'Naperville', 'Joliet', 'Springfield'],
  Indiana: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Carmel'],
  Iowa: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Sioux City', 'Iowa City'],
  Kansas: ['Wichita', 'Overland Park', 'Kansas City', 'Olathe', 'Topeka'],
  Kentucky: [
    'Louisville',
    'Lexington',
    'Bowling Green',
    'Owensboro',
    'Covington',
  ],
  Louisiana: [
    'New Orleans',
    'Baton Rouge',
    'Shreveport',
    'Lafayette',
    'Lake Charles',
  ],
  Maine: ['Portland', 'Lewiston', 'Bangor', 'South Portland', 'Auburn'],
  Maryland: ['Baltimore', 'Columbia', 'Germantown', 'Silver Spring', 'Waldorf'],
  Massachusetts: ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell'],
  Michigan: [
    'Detroit',
    'Grand Rapids',
    'Warren',
    'Sterling Heights',
    'Ann Arbor',
  ],
  Minnesota: [
    'Minneapolis',
    'Saint Paul',
    'Rochester',
    'Duluth',
    'Bloomington',
  ],
  Mississippi: ['Jackson', 'Gulfport', 'Southaven', 'Hattiesburg', 'Biloxi'],
  Missouri: [
    'Kansas City',
    'St. Louis',
    'Springfield',
    'Columbia',
    'Independence',
  ],
  Montana: ['Billings', 'Missoula', 'Great Falls', 'Bozeman', 'Butte'],
  Nebraska: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'],
  Nevada: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks'],
  'New Hampshire': ['Manchester', 'Nashua', 'Concord', 'Dover', 'Rochester'],
  'New Jersey': ['Newark', 'Jersey City', 'Paterson', 'Elizabeth', 'Trenton'],
  'New Mexico': [
    'Albuquerque',
    'Las Cruces',
    'Rio Rancho',
    'Santa Fe',
    'Roswell',
  ],
  'New York': ['New York City', 'Buffalo', 'Rochester', 'Syracuse', 'Albany'],
  'North Carolina': [
    'Charlotte',
    'Raleigh',
    'Greensboro',
    'Durham',
    'Winston-Salem',
  ],
  'North Dakota': ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'West Fargo'],
  Ohio: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'],
  Oklahoma: ['Oklahoma City', 'Tulsa', 'Norman', 'Broken Arrow', 'Edmond'],
  Oregon: ['Portland', 'Salem', 'Eugene', 'Gresham', 'Hillsboro'],
  Pennsylvania: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'],
  'Rhode Island': [
    'Providence',
    'Warwick',
    'Cranston',
    'Pawtucket',
    'East Providence',
  ],
  'South Carolina': [
    'Columbia',
    'Charleston',
    'North Charleston',
    'Mount Pleasant',
    'Rock Hill',
  ],
  'South Dakota': [
    'Sioux Falls',
    'Rapid City',
    'Aberdeen',
    'Brookings',
    'Watertown',
  ],
  Tennessee: [
    'Nashville',
    'Memphis',
    'Knoxville',
    'Chattanooga',
    'Clarksville',
  ],
  Texas: ['Houston', 'San Antonio', 'Dallas', 'Austin', 'Fort Worth'],
  Utah: ['Salt Lake City', 'West Valley City', 'Provo', 'West Jordan', 'Orem'],
  Vermont: ['Burlington', 'South Burlington', 'Rutland', 'Barre', 'Montpelier'],
  Virginia: [
    'Virginia Beach',
    'Norfolk',
    'Chesapeake',
    'Richmond',
    'Newport News',
  ],
  Washington: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue'],
  'West Virginia': [
    'Charleston',
    'Huntington',
    'Morgantown',
    'Parkersburg',
    'Wheeling',
  ],
  Wisconsin: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine'],
  Wyoming: ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Rock Springs'],
};

export const genders = [
  {label: 'Male', value: 0},
  {label: 'Female', value: 1},
  {label: 'Other', value: 2},
];

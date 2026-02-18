import {FC} from 'react';
import {TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {ButtonComp} from '../../../components/Common';
import {useAppDispatch} from '../../../store';
import {setIsLoggedIn} from '../../../store/features/user/userSlice';
import {Text12, Text16} from '../../../components/Common/Text/Text';

type OtpSuccessCardProps = {
  onClose: (value: any) => void;
};

const OtpSuccessCard: FC<OtpSuccessCardProps> = ({onClose}) => {
  const colors = useTheme();
  const styles = createStyles(colors);
  const dispatch = useAppDispatch();

  return (
    <View style={styles.successCardContainer}>
      <TouchableOpacity onPress={onClose} style={styles.closeContainer}>
        <FastImage
          source={getImage('cross')}
          style={styles.close}
          resizeMode={FastImage.resizeMode.contain}
        />
      </TouchableOpacity>

      <FastImage
        source={getImage('check')}
        style={styles.check}
        resizeMode={FastImage.resizeMode.contain}
      />

      <Text16 textStyle={styles.successCardHeading}>
        Account Created Success
      </Text16>

      <Text12 textStyle={styles.successCardLabel}>
        Your account process has been completed successfully, now Enjoy the FTF
        FEED
      </Text12>

      <ButtonComp
        btnName="Ok"
        styleBtn={styles.btn}
        onPress={() => {
          dispatch(setIsLoggedIn(true));
        }}
      />
    </View>
  );
};

export default OtpSuccessCard;

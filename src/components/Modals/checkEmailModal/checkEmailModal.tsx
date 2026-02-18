import {FC} from 'react';
import Modal from 'react-native-modal';
import {View, TouchableOpacity} from 'react-native';

import {Fonts, useTheme} from '../../../shared/theme';
import createStyles from './styles';
import FastImage from 'react-native-fast-image';
import {getImage} from '../../../assets/images/images';
import {Text10, Text12, Text20} from '../../Common/Text/Text';
import {ButtonComp} from '../../Common';
import {navigate} from '../../../navigation/rootNavigation';

type ModalProps = {
  checkEmailModal: boolean;
  setCheckEmailModal: (value: any) => void;
  onFingerprint?: () => void;
  onFaceId?: () => void;
  selectedMethod?: 'fingerprint' | 'faceId';
};

const CheckEmailModal: FC<ModalProps> = ({
  checkEmailModal,
  setCheckEmailModal,
}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);

  const onSignInPress = () => {
    setCheckEmailModal(false);
    navigate('logIn');
  };

  return (
    <Modal
      backdropOpacity={0.1}
      statusBarTranslucent
      isVisible={checkEmailModal}
      style={styles.centeredView}>
      <View style={styles.modalView}>
        <TouchableOpacity
          onPress={() => setCheckEmailModal(false)}
          style={styles.closeContainer}>
          <FastImage
            source={getImage('cross')}
            style={styles.close}
            resizeMode={FastImage.resizeMode.contain}
          />
        </TouchableOpacity>
        <FastImage
          source={getImage('checkEmail')}
          style={styles.emailImg}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text20 textStyle={styles.heading}>Check your Email</Text20>
        <Text12 textStyle={styles.subHeading}>
          Check your email for a link to reset your password. If it doesn’t
          appear within few minutes then check your spam.
        </Text12>

        <ButtonComp
          btnName="Return to SignIn"
          styleBtn={styles.btn}
          styleTxt={{fontFamily: Fonts.SemiBold}}
          textColor={COLORS.scheme === 'dark' ? COLORS.Black : COLORS.White}
          onPress={onSignInPress}
        />
        <Text10
          textStyle={{
            color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray,
          }}>
          Didn’t received Email?{' '}
          <Text10
            textStyle={styles.label}
            onPress={() => setCheckEmailModal(false)}>
            {' '}
            Re-enter your email
          </Text10>
        </Text10>
      </View>
    </Modal>
  );
};

export default CheckEmailModal;

import {FC} from 'react';
import Modal from 'react-native-modal';
import {View, TouchableOpacity} from 'react-native';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {Text12, Text14, Text18} from '../../Common/Text/Text';
import {MaterialIcons} from '../../../shared/vectorIcons';

type ModalProps = {
  biometricModal: boolean;
  setBiometricModal: (value: any) => void;
  onFingerprint?: () => void;
  onFaceId?: () => void;
  selectedMethod?: 'fingerprint' | 'faceId';
};

const BiometricModal: FC<ModalProps> = ({
  biometricModal,
  setBiometricModal,
  onFingerprint,
  onFaceId,
  selectedMethod = 'fingerprint',
}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);

  const closeModal = () => {
    setBiometricModal(false);
  };

  return (
    <Modal
      animationIn="fadeInUp"
      animationOut="fadeOutDown"
      backdropOpacity={0.1}
      statusBarTranslucent
      onBackdropPress={closeModal}
      onSwipeComplete={closeModal}
      swipeDirection="down"
      isVisible={biometricModal}
      style={styles.centeredView}>
      <View style={styles.modalView}>
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              selectedMethod === 'fingerprint'
                ? styles.activeToggleButton
                : styles.inactiveToggleButton,
            ]}
            onPress={onFingerprint}>
            <Text12
              textStyle={[
                styles.toggleText,
                selectedMethod === 'fingerprint'
                  ? styles.activeToggleText
                  : styles.inactiveToggleText,
              ]}>
              Fingerprint
            </Text12>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              selectedMethod === 'faceId'
                ? styles.activeToggleButton
                : styles.inactiveToggleButton,
            ]}
            onPress={onFaceId}>
            <Text12
              textStyle={[
                styles.toggleText,
                selectedMethod === 'faceId'
                  ? styles.activeToggleText
                  : styles.inactiveToggleText,
              ]}>
              Face ID
            </Text12>
          </TouchableOpacity>
        </View>
        <Text18 textStyle={styles.heading}>Authenticate with biometric</Text18>

        <Text14 textStyle={styles.descriptionText}>
          Use your biometric to login your FTF App
        </Text14>

        <Text14 textStyle={styles.instructionText}>
          {selectedMethod === 'fingerprint'
            ? 'Scan your Fingerprint'
            : 'Use your Face Recognition'}
        </Text14>

        {selectedMethod === 'fingerprint' ? (
          <MaterialIcons name="fingerprint" color={COLORS.Primary} size={50} />
        ) : null}

        {/* TODO: will use this in retry case  */}
        {/* <FastImage
          source={getImage('sadEmoji')}
          style={styles.sadEmoji}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text14 textStyle={styles.instructionText}>
          Couldn’t Verify your identity
        </Text14>

        <Text14 textStyle={{...styles.cancelText, color: COLORS.Primary}}>
          Retry
        </Text14> */}

        <TouchableOpacity onPress={closeModal}>
          <Text14 textStyle={styles.cancelText}>Cancel</Text14>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default BiometricModal;

import {FC} from 'react';
import Modal from 'react-native-modal';
import {BlurView} from '@react-native-community/blur';
import {View} from 'react-native';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {isIOS} from '../../../utils/platformUtils/platformCheck';
import {ButtonComp} from '../../Common';
import {Text16, Text18} from '../../Common/Text/Text';

type ModalProps = {
  bookSessionModal: boolean;
  setBookSessionModal: (value: any) => void;
};

const BookSessionModal: FC<ModalProps> = ({
  bookSessionModal,
  setBookSessionModal,
}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const closeModal = () => {
    setBookSessionModal(!bookSessionModal);
  };
  return (
    <Modal
      animationIn="fadeInUp"
      animationOut="fadeOutDown"
      backdropOpacity={0.5}
      statusBarTranslucent
      onBackdropPress={closeModal}
      onSwipeComplete={closeModal}
      swipeDirection="down"
      isVisible={bookSessionModal}
      style={styles.centeredView}>
      {isIOS ? (
        <BlurView style={styles.absolute} blurType="light" blurAmount={4} />
      ) : (
        <View style={styles.absolute} />
      )}
      <View style={styles.modalView}>
        <Text18 textStyle={styles.heading}>Let’s Push The Pace!</Text18>
        <Text16 textStyle={styles.sessionTxt}>
          You’re all set for Semi Private.
        </Text16>
        <ButtonComp
          styleBtn={styles.button}
          btnName="OK"
          onPress={closeModal}
        />
      </View>
    </Modal>
  );
};

export default BookSessionModal;

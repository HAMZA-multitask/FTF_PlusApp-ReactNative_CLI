import {FC} from 'react';
import Modal from 'react-native-modal';
import {FlatList, TextInput, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {Text18} from '../../Common/Text/Text';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {HorizontalView, LineView} from '../../Common';
import {Feather} from '../../../shared/vectorIcons';
import CommentCard from '../../Home/commentCard/comment-card';

type ModalProps = {
  commentModal: boolean;
  setCommentModal: (value: any) => void;
};

const CommentModal: FC<ModalProps> = ({commentModal, setCommentModal}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const closeModal = () => {
    setCommentModal(!commentModal);
  };
  return (
    <Modal
      // animationIn="fadeInUp"
      // animationOut="fadeOutDown"
      backdropOpacity={0.5}
      statusBarTranslucent
      onBackdropPress={closeModal}
      // onSwipeComplete={closeModal}
      // swipeDirection="down"
      isVisible={commentModal}
      style={styles.centeredView}>
      <View style={styles.modalView}>
        <LineView style={styles.indicator} />
        <Text18 textStyle={styles.heading}>Comments (242)</Text18>
        <View style={styles.line1} />
        <FlatList
          // style={{maxHeight: hp('25%')}}
          data={[{}, {}, {}, {}, {}, {}]}
          showsVerticalScrollIndicator={false}
          renderItem={() => <CommentCard />}
        />

        <HorizontalView style={styles.inputContiner}>
          <HorizontalView justifyContent="flex-start">
            <FastImage
              source={getImage('profile')}
              style={styles.profile}
              resizeMode={FastImage.resizeMode.contain}
            />
            <TextInput
              style={styles.input}
              placeholder="Add a comment..."
              placeholderTextColor={
                COLORS.scheme === 'dark' ? COLORS.White : COLORS.PlaceHolder
              }
            />
          </HorizontalView>
          <Feather
            name="send"
            color={COLORS.DarkGray}
            size={20}
            style={{right: wp('2')}}
          />
        </HorizontalView>
      </View>
    </Modal>
  );
};

export default CommentModal;

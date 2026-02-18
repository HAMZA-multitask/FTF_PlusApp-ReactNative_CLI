import {useState} from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {wp} from '../../../utils/dimensions/dimensions';
import {truncateDescription} from '../../../utils/generals';
import {HorizontalView} from '../../Common';
import {PostButtonsOptions} from '../../../utils/constants/data/staticData';
import CommentModal from '../../Modals/commentModal/commentModal';
import {Text11, Text12, Text13, Text14} from '../../Common/Text/Text';
import {Feather} from '../../../shared/vectorIcons';

const PostCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [expanded, setExpanded] = useState(false);
  const [commentModal, setCommentModal] = useState(false);
  const description = `Today, I experienced the most blissful ride outside. The air is fresh  and It feels amazing`;

  const onCommentPress = () => {
    setCommentModal(true);
  };
  return (
    <View style={styles.container}>
      <HorizontalView justifyContent="flex-start">
        <FastImage
          source={getImage('profile')}
          style={styles.profileImg}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={{marginLeft: wp('2')}}>
          <Text14 textStyle={styles.name}>Ereny_aeger01 </Text14>
          <Text12 textStyle={styles.location}>California, USA </Text12>
        </View>
      </HorizontalView>
      <FastImage
        source={getImage('post')}
        style={styles.post}
        resizeMode={FastImage.resizeMode.stretch}
      />
      <HorizontalView style={styles.postBtnView}>
        {PostButtonsOptions(COLORS).map((item, index) => (
          <TouchableOpacity
            key={index}
            style={{...styles.postBtn, marginLeft: index === 1 ? wp('6') : 0}}
            onPress={onCommentPress}>
            {item.icon}
            <Text14 textStyle={styles.postBtnTxt}>
              {index === 0 ? '4.2K' : '273'}
            </Text14>
          </TouchableOpacity>
        ))}
      </HorizontalView>
      <HorizontalView justifyContent="flex-start">
        <HorizontalView justifyContent="flex-start">
          {[{}, {}, {}].map((item, index, array) => {
            return (
              <FastImage
                key={index}
                source={getImage('profile')}
                style={{
                  ...styles.userProfiles,
                  marginLeft: index === 0 ? 0 : wp(-2.2),
                  zIndex: array.length - index,
                }}
                resizeMode={FastImage.resizeMode.contain}
              />
            );
          })}
        </HorizontalView>
        <Text11 textStyle={styles.label2}>Liked By Jack And 4.2k Others</Text11>
      </HorizontalView>
      <Text12 textStyle={styles.label}>
        {truncateDescription(description, expanded)}
        {description.length > 90 && (
          <Text13
            textStyle={styles.label1}
            onPress={() => setExpanded(!expanded)}>
            {expanded ? ' ...View less' : ' ...View more'}
          </Text13>
        )}
      </Text12>

      <Text13 textStyle={{color: COLORS.TextColor}}>19 hour ago</Text13>
      <HorizontalView style={styles.commentCard}>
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
          color={COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray}
          size={25}
          style={{right: wp('4')}}
        />
      </HorizontalView>
      <CommentModal
        commentModal={commentModal}
        setCommentModal={setCommentModal}
      />
    </View>
  );
};

export default PostCard;

import {Fragment, useState} from 'react';
import {ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {
  ButtonComp,
  Header,
  HorizontalView,
  ThemeWrapper,
} from '../../../components/Common';
import {Fonts, useTheme} from '../../../shared/theme';
import createStyles from './styles';
import {
  description,
  infoBoxData,
} from '../../../utils/constants/data/dummyData';
import {wp} from '../../../utils/dimensions/dimensions';
import BookSessionModal from '../../../components/Modals/bookSessionModal/bookSessionModal';
import {Text12, Text14, Text18} from '../../../components/Common/Text/Text';

const SessionDetail = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [bookSessionModal, setBookSessionModal] = useState<boolean>(false);
  return (
    <ThemeWrapper style={styles.container}>
      <SafeAreaView style={styles.topContainer}>
        <Header label="Semi Private" rightContent={<View />} />
        <ScrollView style={{flex: 1}}>
          <HorizontalView style={styles.infoBox}>
            {infoBoxData.map((item, index) => (
              <Fragment key={index}>
                <View style={styles.infoItem}>
                  <Text18 textStyle={styles.infoTitle}>
                    {item.title}
                    <Text12
                      textStyle={styles.subText}>{`  ${item.subtitle}`}</Text12>
                  </Text18>
                  <Text12 textStyle={styles.label}>{item.label}</Text12>
                </View>
                {index !== infoBoxData.length - 1 && (
                  <View style={styles.verticalDivider} />
                )}
              </Fragment>
            ))}
          </HorizontalView>

          <HorizontalView style={styles.container1}>
            <Text14 textStyle={styles.spaces}>3 spaces available</Text14>
            <Text14 textStyle={styles.label1}>Semi Private Floor</Text14>
          </HorizontalView>

          <View style={styles.horizontalDivider} />
          <View style={{paddingHorizontal: wp('8')}}>
            <Text14 textStyle={styles.description}>{description}</Text14>
            <Text14 textStyle={styles.label2}>
              Is semi private personal training for you?
            </Text14>
          </View>
          <ButtonComp
            onPress={() => setBookSessionModal(true)}
            btnName="Book Session"
            styleTxt={{fontFamily: Fonts.SemiBold}}
            styleBtn={styles.btn}
          />
          {bookSessionModal ? (
            <BookSessionModal
              bookSessionModal={bookSessionModal}
              setBookSessionModal={setBookSessionModal}
            />
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default SessionDetail;

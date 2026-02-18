import {View} from 'react-native';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import FastImage from 'react-native-fast-image';
import {getImage} from '../../../assets/images/images';
import Calendar from '../../Common/Calendar/Calendar';
import {Text12, Text14, Text18} from '../../Common/Text/Text';
import {ButtonComp, LineView, HorizontalView} from '../../Common';

const MyWorkout = () => {
  const colors = useTheme();
  const styles = createStyles(colors);
  return (
    <View style={{flex: 1}}>
      <Calendar />
      <View style={styles.container}>
        <Text18 textStyle={styles.heading}>Started Mar 11,2025</Text18>
        <HorizontalView>
          <View style={{marginTop: hp(2)}}>
            <Text14 textStyle={styles.soloTxt}>Solo</Text14>
            <HorizontalView style={{marginTop: hp(1)}}>
              <FastImage
                source={getImage('stopWatch')}
                style={styles.stopWatchIcon}
                resizeMode={FastImage.resizeMode.contain}
              />
              <Text12 textStyle={styles.dateTxt}>Tuesday , 11 Mar</Text12>
            </HorizontalView>
          </View>
          <ButtonComp btnName="Rx 2" styleBtn={styles.rxBtn} />
        </HorizontalView>
        <LineView />
        <Text18 textStyle={styles.heading}>Myzone Effort Range</Text18>

        <View style={styles.myZoneCard}>
          <HorizontalView>
            <FastImage
              source={getImage('lockStage')}
              style={styles.lockStageIcon}
              resizeMode={FastImage.resizeMode.contain}
            />
            <FastImage
              source={getImage('lockStage')}
              style={{marginLeft: wp(2), ...styles.lockStageIcon}}
              resizeMode={FastImage.resizeMode.contain}
            />
          </HorizontalView>
        </View>

        <Text18 textStyle={{marginTop: hp(1), ...styles.heading}}>Note</Text18>
        <Text14 textStyle={styles.descriptionTxt}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu
          turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec
          fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
          elit sed risus. Maecenas eget condimentum velit, sit amet feugiat
          lectus. Class aptent taciti sociosqu ad litora torquent per conubia
          nostra, per.
        </Text14>

        <ButtonComp
          icon={
            <FastImage
              source={getImage('time')}
              style={styles.stopWatchIcon}
              resizeMode={FastImage.resizeMode.contain}
            />
          }
          btnName="Workout Timer"
          textColor={colors.Primary}
          styleTxt={{fontWeight: '600'}}
          styleBtn={{backgroundColor: colors.Primary10, marginTop: hp(2)}}
        />
      </View>
    </View>
  );
};

export default MyWorkout;

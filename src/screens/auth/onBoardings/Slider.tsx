import {StyleSheet, View} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {useTheme} from '../../../shared/theme';
import {HorizontalView} from '../../../components/Common';

const Slider = ({currentIndex}: {currentIndex: number}) => {
  const COLORS = useTheme();

  return (
    <HorizontalView style={styles.mainContainer}>
      {[{}, {}, {}].map((_, index) => {
        return (
          <View
            key={index}
            style={[
              styles.container,
              {
                width: currentIndex === index ? wp('6') : wp('3'),
                backgroundColor:
                  currentIndex === index ? COLORS.Alert : COLORS.White,
              },
            ]}
          />
        );
      })}
    </HorizontalView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {justifyContent: 'center', marginVertical: hp('2')},
  container: {
    height: hp('0.60'),
    marginLeft: wp('1'),
    borderRadius: 4,
  },
});

export default Slider;

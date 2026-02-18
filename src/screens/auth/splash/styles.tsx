import {StyleSheet} from 'react-native';
import {hp} from '../../../utils/dimensions/dimensions';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 93,
    height: 89,
    alignSelf: 'center',
  },
  logo1: {
    width: 82,
    height: 33,
    position: 'absolute',
    bottom: hp('3'),
    alignSelf: 'center',
  },
});

export default styles;

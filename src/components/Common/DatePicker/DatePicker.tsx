import {Modal, TouchableOpacity, View} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {isIOS} from '../../../utils/platformUtils/platformCheck';
import {Text16} from '../Text/Text';

type Picker = {
  showDatePicker: boolean;
  setShowDatePicker: (value: boolean) => void;
  selectedDate: Date;
  handleDateChange: (event: any, selectedDate: Date) => void;
};

const DatePicker = ({
  showDatePicker,
  setShowDatePicker,
  selectedDate,
  handleDateChange,
}: Picker) => {
  const colors = useTheme();
  const styles = createStyles(colors);
  return isIOS ? (
    <Modal
      transparent
      visible={showDatePicker}
      onRequestClose={() => setShowDatePicker(false)}>
      <TouchableOpacity
        activeOpacity={1}
        onPressOut={() => setShowDatePicker(false)}
        style={styles.modal}>
        <View style={styles.container}>
          <Text16 textStyle={styles.cancelTxt}>Cancel</Text16>
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="spinner"
            // @ts-ignore
            onChange={handleDateChange}
            maximumDate={new Date()}
            themeVariant={'light'}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  ) : (
    showDatePicker && (
      <DateTimePicker
        value={selectedDate}
        mode="date"
        display="default"
        // @ts-ignore
        onChange={handleDateChange}
        maximumDate={new Date()}
      />
    )
  );
};

export default DatePicker;

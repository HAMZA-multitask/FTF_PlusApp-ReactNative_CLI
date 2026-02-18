import {TextInput, TouchableOpacity} from 'react-native';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import HorizontalView from '../HorizontalView/HorizontalView';
import {Feather} from '../../../shared/vectorIcons';

const Search = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <HorizontalView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search"
        placeholderTextColor={COLORS.PlaceHolder}
      />
      <TouchableOpacity style={styles.iconContainer}>
        <Feather name="search" size={25} color={COLORS.White} />
      </TouchableOpacity>
    </HorizontalView>
  );
};

export default Search;

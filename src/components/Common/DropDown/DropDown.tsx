import React, {FC, useState} from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import {Text14} from '../Text/Text';
import {Feather} from '../../../shared/vectorIcons';
import {useTheme} from '../../../shared/theme';
import createStyles from './styles';
import {getImage} from '../../../assets/images/images';

interface CustomDropdownProps {
  data: {label: string; value: string | number}[];
  value: string | number;
  onSelect: (item: string | number) => void;
  placeholder?: string;
  disabled?: boolean;
  zIndex?: number;
  iconName?: string;
}

export const CustomDropdown: FC<CustomDropdownProps> = ({
  data,
  value,
  onSelect,
  placeholder = 'Select an option',
  disabled = false,
  zIndex = 1000,
  iconName,
}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const [visible, setVisible] = useState<boolean>(false);

  const toggleDropdown = (): void => {
    if (!disabled) {
      setVisible(!visible);
    }
  };
  const renderItem = (item: {label: string; value: string | number}) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => {
        onSelect(item.value);
        setVisible(false);
      }}
      key={item?.value?.toString()}>
      <Text14 textStyle={styles.itemText}>{item.label}</Text14>
    </TouchableOpacity>
  );

  const isPlaceholder = data.find(d => d.value === value) === undefined;

  return (
    <View style={[styles.container, {zIndex}]}>
      <TouchableOpacity
        style={[styles.button, disabled && styles.buttonDisabled]}
        onPress={toggleDropdown}
        disabled={disabled}
        activeOpacity={0.7}>
        {iconName && (
          <FastImage source={getImage(iconName)} style={styles.leftIcon} />
        )}

        <Text14
          textStyle={[
            styles.buttonText,
            isPlaceholder && styles.placeholderText,
          ]}>
          {data.find(d => d.value === value)?.label || placeholder}
        </Text14>
        <Feather
          name={visible ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#6c757d"
        />
      </TouchableOpacity>

      {visible && (
        <View style={styles.dropdown}>
          <FlatList
            data={data}
            renderItem={({item}) => renderItem(item)}
            keyExtractor={item =>
              item?.value !== undefined
                ? item.value.toString()
                : Math.random().toString()
            }
            nestedScrollEnabled
          />
        </View>
      )}
    </View>
  );
};

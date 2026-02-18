import {useEffect, useState} from 'react';
import {Keyboard, Platform} from 'react-native';

export const formatTimeInSeconds = (time: number) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;
};

export const truncateDescription = (description: string, expanded: boolean) => {
  if (description.length <= 90 || expanded) {
    return description;
  }
  const truncatedDesc = description.slice(0, 90);
  return truncatedDesc;
};

declare global {
  var nativeFabricUIManager: any | undefined;
}

export const isShadowFeatureSupported = (feature: string): boolean => {
  const isNewArch = typeof global.nativeFabricUIManager !== 'undefined';

  if (!isNewArch) return false;

  switch (feature) {
    case 'boxShadow':
      if (Platform.OS === 'ios') return true;
      return Platform.OS === 'android' && Platform.Version >= 28;

    case 'blur':
      if (Platform.OS === 'ios') {
        return false;
      }
      return Platform.OS === 'android' && Platform.Version >= 31;

    default:
      return false;
  }
};

export const useKeyboardVisibility = () => {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return keyboardVisible;
};

export const formatDate = (date: any) =>
  new Date(date).toISOString().split('T')[0];

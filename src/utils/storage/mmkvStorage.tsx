import {MMKV} from 'react-native-mmkv';
import {Storage} from 'redux-persist';

// Initialize the storage
export const storage = new MMKV();

export const getItemFromMMKVStorage = (itemKey: string) => {
  const item = storage.getString(itemKey);
  return item || null;
};

export const saveItemInMMKVStorage = (
  itemKey: string,
  itemValue: string | number | boolean,
) => {
  try {
    storage.set(itemKey, itemValue);
  } catch (e) {
    console.log(`Error while setting key ${itemKey} in storage`, e);
  }
};

export const removeItemFromMMKVStorage = (itemKey: string) => {
  if (!itemKey) {
    return;
  }

  try {
    storage.delete(itemKey);
  } catch (e) {
    console.log(`Error while removing key ${itemKey} from storage`, e);
  }
};

//Redux Storage
export const reduxStorage: Storage = {
  setItem: (key, value) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: key => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: key => {
    storage.delete(key);
    return Promise.resolve();
  },
};

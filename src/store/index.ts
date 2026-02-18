import {combineSlices, configureStore} from '@reduxjs/toolkit';
import {persistReducer, persistStore} from 'redux-persist';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import {setupListeners} from '@reduxjs/toolkit/query';
import {reduxStorage} from '../utils/storage/mmkvStorage';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';

import authSlice from './features/auth/authSlice';
import userSlice from './features/user/userSlice';
import authApiSlice from './features/auth/authApiSlice';

const rootReducer = combineSlices(
authSlice,
userSlice,
authApiSlice,
);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof configuredStore.dispatch;

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  stateReconciler: autoMergeLevel2,
  blacklist: ['auth'],
  whitelist: ['user'],
};

const persistedReducer = persistReducer<RootState>(persistConfig, rootReducer);

export const configuredStore = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(
      authApiSlice.middleware),
});

setupListeners(configuredStore.dispatch);

export const persistor = persistStore(configuredStore);

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

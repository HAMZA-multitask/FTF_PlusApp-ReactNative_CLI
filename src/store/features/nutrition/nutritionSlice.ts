import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  userData: {},
  isLoggedIn: false,
};

export const nutritionSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const {setUserData, setIsLoggedIn} = nutritionSlice.actions;
export default nutritionSlice;

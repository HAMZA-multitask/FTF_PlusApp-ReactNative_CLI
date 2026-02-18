import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  userData: {},
  isLoggedIn: false,
  token:null
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
  },
});

export const {setUserData, setIsLoggedIn, setToken} = userSlice.actions;
export default userSlice;

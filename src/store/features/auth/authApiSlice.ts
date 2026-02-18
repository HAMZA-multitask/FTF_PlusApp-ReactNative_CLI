import {createApi} from '@reduxjs/toolkit/query/react';
import axiosBaseQuery from '../../axiosBaseQuery';
import API_ROUTES from '../../../common/apiRoutes';

const authApiSlice = createApi({
  baseQuery: axiosBaseQuery,
  reducerPath: 'authApi',
  endpoints: builder => ({
    logIn: builder.mutation({
      query: args => ({
        url: API_ROUTES.logIn,
        method: 'post',
        ...args,
      }),
    }),
    signUpUser: builder.mutation({
      query: args => ({
        url: API_ROUTES.signUpUser,
        method: 'post',
        ...args,
      }),
    }),
    verifyOTP: builder.mutation({
      query: args => ({
        url: API_ROUTES.verifyOTP,
        method: 'post',
        ...args,
      }),
    }),
    passwordReset: builder.mutation({
      query: args => ({
        url: API_ROUTES.passwordReset,
        method: 'post',
        ...args,
      }),
    }),
    sendOtp: builder.mutation({
      query: args => ({
        url: API_ROUTES.sendOtp,
        method: 'post',
        ...args,
      }),
    }),
  }),
});

export const {useLogInMutation, useSignUpUserMutation, useVerifyOTPMutation, usePasswordResetMutation , useSendOtpMutation} =
  authApiSlice;
export default authApiSlice;

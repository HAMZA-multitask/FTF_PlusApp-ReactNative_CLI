import {AxiosRequestConfig} from 'axios';
import axiosInstance from './axiosInstance';

const axiosBaseQuery = (config: AxiosRequestConfig) => {
  return axiosInstance(config);
};

export default axiosBaseQuery;

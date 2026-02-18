import axios from 'axios';
import {configuredStore} from '.';
import CONFIG from '../common/config';


const consoleApiLogs = (apiConfigs = null, apiResponse = null, axiosMsg = '') => {
  // console.log('====== API LOGS ======');
  // console.log('Message:', axiosMsg);
  // console.log('Request Config:', apiConfigs);
  // console.log('Response:', apiResponse);
  // console.log('=======================');
};

const axiosInstance = axios.create({
  baseURL: CONFIG.API_BASE_URL,
});

axiosInstance.interceptors.request.use(
  config => {
    const token = configuredStore.getState().user.token;
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  async response => {
    const config = response?.config;
  
    
    consoleApiLogs(config, response, 'Response Success');
    
    // FIXED: Return data in the format RTK Query expects
    return { data: response.data };
  },

    async error => {
    const config = error?.config;
    const response = error?.response;
    const errorData = response?.data;
    
  
    let errorMessage;
    if (errorData?.message) {
      errorMessage = errorData.message;
    } else if (errorData?.error && typeof errorData.error === 'string') {
      errorMessage = errorData.error;
    } else if (errorData?.error && typeof errorData.error === 'object') {
      const firstErrorKey = Object.keys(errorData.error)[0];
      const firstError = errorData.error[firstErrorKey];
      errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
    } else if (Array.isArray(errorData?.error)) {
      errorMessage = errorData.error[0];
    } else if (Array.isArray(errorData?.non_field_errors)) {
      errorMessage = errorData.non_field_errors[0];
    } else {
      errorMessage = 
        errorData?.error?.message || 
        error?.message || 
        'Something went wrong!';
    }
    
   
    consoleApiLogs(config, response, errorMessage);
    
    // CRITICAL: Use format that RTK Query can properly handle - don't nest the error
    return Promise.reject({
      status: response?.status,
      data: errorData,
      message: errorMessage
    });
  }
);


export default axiosInstance;
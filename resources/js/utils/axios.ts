// resources/js/utils/axios.ts

import axios from 'axios';

axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401 || status === 419) {
        // Sessão expirada ou token inválido
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default axios;

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // URL base da API
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptores para adicionar lógica antes de enviar a requisição
api.interceptors.request.use(
  (config) => {
    // Adicione qualquer lógica antes de enviar a requisição
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptores para lidar com respostas
api.interceptors.response.use(
  (response) => {
    return response.data; // Retorna apenas os dados da resposta
  },
  (error) => {
    // Lógica para lidar com erros
    return Promise.reject(error);
  }
);

export default api;
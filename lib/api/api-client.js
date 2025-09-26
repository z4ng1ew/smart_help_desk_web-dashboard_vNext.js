// Базовый URL для API (замените на ваш адрес Mockoon сервера)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Функция для выполнения запросов к API с токеном
export const apiRequest = async (endpoint, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Объединяем заголовки
  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  // Добавляем токен в заголовки, если он доступен
  const token = typeof window !== 'undefined' ? localStorage.getItem('kc_token') : null;
  if (token) {
    mergedOptions.headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, mergedOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Функции для работы с тикетами
export const getTickets = async () => {
  return await apiRequest('/tickets');
};

export const getTicketById = async (id) => {
  return await apiRequest(`/tickets/${id}`);
};

export const createTicket = async (ticketData) => {
  return await apiRequest('/tickets', {
    method: 'POST',
    body: JSON.stringify(ticketData),
  });
};

export const updateTicket = async (id, ticketData) => {
  return await apiRequest(`/tickets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(ticketData),
  });
};

export const deleteTicket = async (id) => {
  return await apiRequest(`/tickets/${id}`, {
    method: 'DELETE',
  });
};

// Функции для работы со статистикой
export const getTicketsStats = async () => {
  return await apiRequest('/stats/tickets');
};

export const getTicketsByMonth = async () => {
  return await apiRequest('/stats/monthly');
};

export const getTicketsByPriority = async () => {
  return await apiRequest('/stats/priority');
};

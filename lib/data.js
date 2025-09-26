import { getTickets, getTicketById as apiGetTicketById, createTicket as apiCreateTicket, getTicketsStats as apiGetTicketsStats, getTicketsByMonth as apiGetTicketsByMonth, getTicketsByPriority as apiGetTicketsByPriority } from './api/api-client';

// Для демонстрации мы будем использовать заглушки, но в реальном приложении здесь будут вызовы API
let tickets = [
  {
    id: 1,
    title: 'Проблема с принтером в офисе 101',
    description: 'Принтер не печатает документы, горит красная лампочка',
    status: 'open',
    priority: 'medium',
    category: 'hardware',
    assignee: 'Иван Петров',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    title: 'Не работает интернет в переговорной',
    description: 'Wi-Fi подключается, но нет доступа к интернету',
    status: 'in_progress',
    priority: 'high',
    category: 'network',
    assignee: 'Мария Сидорова',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-15T09:00:00Z'
  },
  {
    id: 3,
    title: 'Установка нового ПО',
    description: 'Необходимо установить Adobe Photoshop на рабочее место дизайнера',
    status: 'closed',
    priority: 'low',
    category: 'software',
    assignee: 'Алексей Смирнов',
    createdAt: '2024-01-12T16:45:00Z',
    updatedAt: '2024-01-13T11:30:00Z'
  },
  {
    id: 4,
    title: 'Критическая ошибка сервера',
    description: 'Основной сервер недоступен, все сервисы не работают',
    status: 'open',
    priority: 'critical',
    category: 'technical',
    assignee: null,
    createdAt: '2024-01-16T08:15:00Z',
    updatedAt: '2024-01-16T08:15:00Z'
  }
];

// Асинхронные функции для работы с API
export async function getAllTickets() {
  try {
    // В реальном приложении здесь будет вызов API:
    // return await getTickets();
    
    // Пока используем заглушку
    return tickets;
  } catch (error) {
    console.error('Failed to fetch tickets:', error);
    return tickets; // Возвращаем заглушку в случае ошибки
  }
}

export async function getTicketById(id) {
  try {
    // В реальном приложении здесь будет вызов API:
    // return await apiGetTicketById(id);
    
    // Пока используем заглушку
    return tickets.find(ticket => ticket.id === parseInt(id));
  } catch (error) {
    console.error(`Failed to fetch ticket ${id}:`, error);
    return tickets.find(ticket => ticket.id === parseInt(id)); // Возвращаем заглушку в случае ошибки
  }
}

export async function createTicket(ticketData) {
  try {
    // В реальном приложении здесь будет вызов API:
    // return await apiCreateTicket(ticketData);
    
    // Пока используем заглушку
    const newTicket = {
      id: Math.max(...tickets.map(t => t.id)) + 1,
      ...ticketData,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tickets.push(newTicket);
    return newTicket;
  } catch (error) {
    console.error('Failed to create ticket:', error);
    
    // Возвращаем заглушку в случае ошибки
    const newTicket = {
      id: Math.max(...tickets.map(t => t.id)) + 1,
      ...ticketData,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tickets.push(newTicket);
    return newTicket;
  }
}

export async function getTicketsStats() {
  try {
    // В реальном приложении здесь будет вызов API:
    // return await apiGetTicketsStats();
    
    // Пока используем заглушку
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const inProgress = tickets.filter(t => t.status === 'in_progress').length;
    const closed = tickets.filter(t => t.status === 'closed').length;
    
    return { total, open, inProgress, closed };
  } catch (error) {
    console.error('Failed to fetch tickets stats:', error);
    
    // Возвращаем заглушку в случае ошибки
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const inProgress = tickets.filter(t => t.status === 'in_progress').length;
    const closed = tickets.filter(t => t.status === 'closed').length;
    
    return { total, open, inProgress, closed };
  }
}

export async function getTicketsByMonth() {
  try {
    // В реальном приложении здесь будет вызов API:
    // return await apiGetTicketsByMonth();
    
    // Пока используем заглушку
    return [
      { month: 'Янв', tickets: 45 },
      { month: 'Фев', tickets: 52 },
      { month: 'Мар', tickets: 48 },
      { month: 'Апр', tickets: 61 },
      { month: 'Май', tickets: 55 },
      { month: 'Июн', tickets: 67 }
    ];
  } catch (error) {
    console.error('Failed to fetch monthly stats:', error);
    
    // Возвращаем заглушку в случае ошибки
    return [
      { month: 'Янв', tickets: 45 },
      { month: 'Фев', tickets: 52 },
      { month: 'Мар', tickets: 48 },
      { month: 'Апр', tickets: 61 },
      { month: 'Май', tickets: 55 },
      { month: 'Июн', tickets: 67 }
    ];
  }
}

export async function getTicketsByPriority() {
  try {
    // В реальном приложении здесь будет вызов API:
    // return await apiGetTicketsByPriority();
    
    // Пока используем заглушку
    return [
      { priority: 'Низкий', count: 15 },
      { priority: 'Средний', count: 45 },
      { priority: 'Высокий', count: 25 },
      { priority: 'Критический', count: 8 }
    ];
  } catch (error) {
    console.error('Failed to fetch priority stats:', error);
    
    // Возвращаем заглушку в случае ошибки
    return [
      { priority: 'Низкий', count: 15 },
      { priority: 'Средний', count: 45 },
      { priority: 'Высокий', count: 25 },
      { priority: 'Критический', count: 8 }
    ];
  }
}

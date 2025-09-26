export function getStatusColor(status) {
  switch (status) {
    case 'open':
      return 'orange';
    case 'in_progress':
      return 'blue';
    case 'closed':
      return 'green';
    default:
      return 'gray';
  }
}

export function getPriorityColor(priority) {
  switch (priority) {
    case 'low':
      return 'green';
    case 'medium':
      return 'yellow';
    case 'high':
      return 'orange';
    case 'critical':
      return 'red';
    default:
      return 'gray';
  }
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
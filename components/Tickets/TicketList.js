import { useState, useEffect } from 'react';
import { Table, Badge, Button, Group, Select, TextInput, ActionIcon, Text } from '@mantine/core';
import { IconEye, IconEdit, IconSearch } from '@tabler/icons-react';
import { getAllTickets } from '../../lib/data';
import { getPriorityColor, getStatusColor } from '../../lib/utils';

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true);
        const data = await getAllTickets();
        setTickets(data);
        setFilteredTickets(data);
      } catch (err) {
        setError('Не удалось загрузить задания');
        console.error('Error fetching tickets:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const handleFilter = () => {
    let filtered = tickets;
    
    if (statusFilter) {
      filtered = filtered.filter(ticket => ticket.status === statusFilter);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(ticket => 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredTickets(filtered);
  };

  if (loading) {
    return <Text>Загрузка заданий...</Text>;
  }

  if (error) {
    return <Text color="red">Ошибка: {error}</Text>;
  }

  const rows = filteredTickets.map((ticket) => (
    <Table.Tr key={ticket.id}>
      <Table.Td>{ticket.id}</Table.Td>
      <Table.Td>{ticket.title}</Table.Td>
      <Table.Td>
        <Badge color={getStatusColor(ticket.status)} variant="light">
          {ticket.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge color={getPriorityColor(ticket.priority)} variant="outline">
          {ticket.priority}
        </Badge>
      </Table.Td>
      <Table.Td>{ticket.assignee || 'Не назначен'}</Table.Td>
      <Table.Td>{new Date(ticket.createdAt).toLocaleDateString('ru-RU')}</Table.Td>
      <Table.Td>
        <Group gap="xs">
          <ActionIcon variant="subtle" color="blue">
            <IconEye size={16} />
          </ActionIcon>
          <ActionIcon variant="subtle" color="gray">
            <IconEdit size={16} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <Group mb="md">
        <TextInput
          placeholder="Поиск по названию или описанию"
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Select
          placeholder="Фильтр по статусу"
          data={[
            { value: '', label: 'Все статусы' },
            { value: 'open', label: 'Открыто' },
            { value: 'in_progress', label: 'В работе' },
            { value: 'closed', label: 'Закрыто' }
          ]}
          value={statusFilter}
          onChange={setStatusFilter}
        />
        <Button onClick={handleFilter}>Применить</Button>
      </Group>

      <Table highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>ID</Table.Th>
            <Table.Th>Название</Table.Th>
            <Table.Th>Статус</Table.Th>
            <Table.Th>Приоритет</Table.Th>
            <Table.Th>Исполнитель</Table.Th>
            <Table.Th>Дата создания</Table.Th>
            <Table.Th>Действия</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </>
  );
}
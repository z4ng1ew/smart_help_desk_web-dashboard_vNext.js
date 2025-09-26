import { useState, useEffect } from 'react';
import { SimpleGrid, Paper, Title, Text } from '@mantine/core';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { getTicketsStats, getTicketsByMonth, getTicketsByPriority } from '../../lib/data';

const COLORS = ['#FF8042', '#00C49F', '#FFBB28', '#8884d8'];

export default function StatsCharts() {
  const [stats, setStats] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [priorityData, setPriorityData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsData, monthlyData, priorityData] = await Promise.all([
          getTicketsStats(),
          getTicketsByMonth(),
          getTicketsByPriority()
        ]);
        
        setStats(statsData);
        setMonthlyData(monthlyData);
        setPriorityData(priorityData);
      } catch (err) {
        setError('Не удалось загрузить статистику');
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Text>Загрузка статистики...</Text>;
  }

  if (error) {
    return <Text color="red">Ошибка: {error}</Text>;
  }

  if (!stats) {
    return <Text>Нет данных для отображения</Text>;
  }

  const statusData = [
    { name: 'Открытые', value: stats.open, color: '#FF8042' },
    { name: 'В работе', value: stats.inProgress, color: '#00C49F' },
    { name: 'Закрытые', value: stats.closed, color: '#FFBB28' },
  ];

  return (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
      <Paper shadow="sm" p="md" radius="md">
        <Title order={3} mb="md">Статусы заданий</Title>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Paper>

      <Paper shadow="sm" p="md" radius="md">
        <Title order={3} mb="md">Заданий по месяцам</Title>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="tickets" stroke="#8884d8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Paper>

      <Paper shadow="sm" p="md" radius="md">
        <Title order={3} mb="md">Приоритет заданий</Title>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={priorityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="priority" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      <Paper shadow="sm" p="md" radius="md">
        <Title order={3} mb="md">Общая статистика</Title>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={[
            { name: 'Всего', value: stats.total },
            { name: 'Открытые', value: stats.open },
            { name: 'В работе', value: stats.inProgress },
            { name: 'Закрытые', value: stats.closed }
          ]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </SimpleGrid>
  );
}
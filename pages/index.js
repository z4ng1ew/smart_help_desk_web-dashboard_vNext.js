import { Container, Title, Text, Button, Group, Card, SimpleGrid, Badge, Center, Paper } from '@mantine/core';
import { IconTicket, IconPlus, IconChartBar, IconLogin } from '@tabler/icons-react';
import Link from 'next/link';
import { getTicketsStats } from '../lib/data';
import { useAuth } from '../lib/keycloak/auth-context';
import { useState, useEffect } from 'react';

export default function Home() {
  const { isAuthenticated, login, loading: authLoading } = useAuth();
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      if (isAuthenticated) {
        try {
          setStatsLoading(true);
          const data = await getTicketsStats();
          setStats(data);
        } catch (err) {
          setStatsError('Не удалось загрузить статистику');
          console.error('Error fetching stats:', err);
        } finally {
          setStatsLoading(false);
        }
      }
    };

    fetchStats();
  }, [isAuthenticated]);

  if (authLoading) {
    return (
      <Container size="lg">
        <Center style={{ height: '100%' }}>
          <Text>Загрузка...</Text>
        </Center>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container size="lg">
        <Center style={{ height: '100%' }}>
          <Paper p="xl" shadow="md" withBorder>
            <Title order={2} mb="md" ta="center">Добро пожаловать в Smart Helpdesk</Title>
            <Text mb="xl" ta="center">Пожалуйста, войдите в систему для доступа к приложению</Text>
            <Center>
              <Button 
                leftSection={<IconLogin size={16} />}
                size="lg" 
                onClick={login}
              >
                Войти через Keycloak
              </Button>
            </Center>
          </Paper>
        </Center>
      </Container>
    );
  }

  if (statsLoading) {
    return (
      <Container size="lg">
        <Center style={{ height: '100%' }}>
          <Text>Загрузка статистики...</Text>
        </Center>
      </Container>
    );
  }

  if (statsError) {
    return (
      <Container size="lg">
        <Center style={{ height: '100%' }}>
          <Text color="red">Ошибка: {statsError}</Text>
        </Center>
      </Container>
    );
  }

  return (
    <Container size="lg">
      <Title order={1} mb="xl">Helpdesk Dashboard</Title>
      
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} mb="xl">
        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text fw={500}>Всего заданий</Text>
            <IconTicket size={20} />
          </Group>
          <Text size="xl" fw={700} c="blue">{stats?.total || 0}</Text>
        </Card>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text fw={500}>Открытые</Text>
            <Badge color="orange" variant="light">Open</Badge>
          </Group>
          <Text size="xl" fw={700} c="orange">{stats?.open || 0}</Text>
        </Card>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text fw={500}>В работе</Text>
            <Badge color="blue" variant="light">Progress</Badge>
          </Group>
          <Text size="xl" fw={700} c="blue">{stats?.inProgress || 0}</Text>
        </Card>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text fw={500}>Закрытые</Text>
            <Badge color="green" variant="light">Closed</Badge>
          </Group>
          <Text size="xl" fw={700} c="green">{stats?.closed || 0}</Text>
        </Card>
      </SimpleGrid>

      <Group justify="center" gap="md">
        <Button 
          component={Link} 
          href="/tickets" 
          leftSection={<IconTicket size={16} />}
          size="lg"
        >
          Просмотр заданий
        </Button>
        <Button 
          component={Link} 
          href="/tickets/create" 
          leftSection={<IconPlus size={16} />}
          size="lg" 
          variant="outline"
        >
          Создать задание
        </Button>
        <Button 
          component={Link} 
          href="/stats" 
          leftSection={<IconChartBar size={16} />}
          size="lg" 
          variant="light"
        >
          Статистика
        </Button>
      </Group>
    </Container>
  );
}

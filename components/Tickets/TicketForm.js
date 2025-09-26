import { useState } from 'react';
import { useRouter } from 'next/router';
import { TextInput, Textarea, Select, Button, Group, Paper, Text } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { createTicket } from '../../lib/data';

export default function TicketForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const form = useForm({
    initialValues: {
      title: '',
      description: '',
      priority: 'medium',
      category: 'technical',
      assignee: ''
    },

    validate: {
      title: (value) => (!value ? 'Название обязательно' : null),
      description: (value) => (!value ? 'Описание обязательно' : null),
    },
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    setError(null);
    try {
      const newTicket = await createTicket(values);
      notifications.show({
        title: 'Успешно!',
        message: `Задание #${newTicket.id} создано`,
        color: 'green',
      });
      router.push('/tickets');
    } catch (error) {
      setError('Не удалось создать задание');
      notifications.show({
        title: 'Ошибка!',
        message: 'Не удалось создать задание',
        color: 'red',
      });
      console.error('Error creating ticket:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper shadow="sm" p="xl" radius="md">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        {error && <Text color="red" mb="md">Ошибка: {error}</Text>}
        <TextInput
          label="Название"
          placeholder="Краткое описание проблемы"
          {...form.getInputProps('title')}
          mb="md"
        />

        <Textarea
          label="Описание"
          placeholder="Подробное описание проблемы"
          minRows={4}
          {...form.getInputProps('description')}
          mb="md"
        />

        <Group grow mb="md">
          <Select
            label="Приоритет"
            data={[
              { value: 'low', label: 'Низкий' },
              { value: 'medium', label: 'Средний' },
              { value: 'high', label: 'Высокий' },
              { value: 'critical', label: 'Критический' }
            ]}
            {...form.getInputProps('priority')}
          />

          <Select
            label="Категория"
            data={[
              { value: 'technical', label: 'Техническая' },
              { value: 'software', label: 'ПО' },
              { value: 'hardware', label: 'Оборудование' },
              { value: 'network', label: 'Сеть' },
              { value: 'other', label: 'Другое' }
            ]}
            {...form.getInputProps('category')}
          />
        </Group>

        <TextInput
          label="Исполнитель"
          placeholder="Назначить исполнителя (опционально)"
          {...form.getInputProps('assignee')}
          mb="xl"
        />

        <Group justify="flex-end">
          <Button variant="subtle" onClick={() => router.back()}>
            Отмена
          </Button>
          <Button type="submit" loading={loading}>
            Создать задание
          </Button>
        </Group>
      </form>
    </Paper>
  );
}
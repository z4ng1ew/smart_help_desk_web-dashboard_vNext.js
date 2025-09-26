import { useState } from 'react';
import { AppShell, NavLink, Group, Text, Burger, Button, Menu, Avatar } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconHome, IconTicket, IconPlus, IconChartBar, IconUser, IconLogin, IconLogout } from '@tabler/icons-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../lib/keycloak/auth-context';

const navItems = [
  { label: 'Главная', href: '/', icon: IconHome },
  { label: 'Задания', href: '/tickets', icon: IconTicket },
  { label: 'Создать задание', href: '/tickets/create', icon: IconPlus },
  { label: 'Статистика', href: '/stats', icon: IconChartBar },
];

export default function Navbar() {
  const [opened, { toggle }] = useDisclosure();
  const router = useRouter();
  const { isAuthenticated, user, login, logout, loading } = useAuth();

  const getUserInitials = () => {
    if (!user) return '';
    const firstName = user.given_name || '';
    const lastName = user.family_name || '';
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getUserName = () => {
    if (!user) return '';
    const firstName = user.given_name || '';
    const lastName = user.family_name || '';
    if (firstName || lastName) {
      return `${firstName} ${lastName}`.trim();
    }
    return user.preferred_username || user.email || 'Пользователь';
  };

  return (
    <>
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Text size="lg" fw={700}>Smart Helpdesk</Text>
          </Group>
          
          {loading ? (
            <Text>Загрузка...</Text>
          ) : isAuthenticated ? (
            <Menu>
              <Menu.Target>
                <Button variant="subtle" leftSection={<Avatar size="sm" radius="xl">{getUserInitials()}</Avatar>}>
                  {getUserName()}
                </Button>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item 
                  leftSection={<IconLogout size={16} />}
                  onClick={logout}
                >
                  Выйти
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          ) : (
            <Button 
              leftSection={<IconLogin size={16} />}
              onClick={login}
            >
              Войти
            </Button>
          )}
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            component={Link}
            href={item.href}
            label={item.label}
            leftSection={<item.icon size="1rem" />}
            active={router.pathname === item.href}
          />
        ))}
      </AppShell.Navbar>
    </>
  );
}

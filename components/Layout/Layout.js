import { AppShell } from '@mantine/core';
import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 250, breakpoint: 'sm' }}
      padding="md"
    >
      <Navbar />
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
import { Container, Title } from '@mantine/core';
import TicketList from '../../components/Tickets/TicketList';
import { withAuth } from '../../lib/keycloak/withAuth';

function TicketsPage() {
  return (
    <Container size="xl">
      <Title order={1} mb="xl">Список заданий</Title>
      <TicketList />
    </Container>
  );
}

export default withAuth(TicketsPage);

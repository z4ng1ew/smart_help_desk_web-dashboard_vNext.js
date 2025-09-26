import { Container, Title } from '@mantine/core';
import TicketForm from '../../components/Tickets/TicketForm';
import { withAuth } from '../../lib/keycloak/withAuth';

function CreateTicketPage() {
  return (
    <Container size="md">
      <Title order={1} mb="xl">Создать новое задание</Title>
      <TicketForm />
    </Container>
  );
}

export default withAuth(CreateTicketPage);
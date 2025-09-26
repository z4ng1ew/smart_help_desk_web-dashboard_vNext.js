import { Container, Title } from '@mantine/core';
import StatsCharts from '../components/Charts/StatsCharts';
import { withAuth } from '../lib/keycloak/withAuth';

function StatsPage() {
  return (
    <Container size="xl">
      <Title order={1} mb="xl">Статистика</Title>
      <StatsCharts />
    </Container>
  );
}

export default withAuth(StatsPage);
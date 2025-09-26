import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import Layout from '../components/Layout/Layout';
import { AuthProvider } from '../lib/keycloak/auth-context';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

export default function App({ Component, pageProps }) {
  return (
    <MantineProvider>
      <AuthProvider>
        <Notifications />
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </AuthProvider>
    </MantineProvider>
  );
}
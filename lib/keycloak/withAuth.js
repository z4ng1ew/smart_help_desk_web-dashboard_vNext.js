import { useAuth } from './auth-context';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { Center, Text } from '@mantine/core';

export const withAuth = (WrappedComponent) => {
  return function AuthenticatedComponent(props) {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading && !isAuthenticated) {
        router.push('/');
      }
    }, [isAuthenticated, loading, router]);

    if (loading) {
      return (
        <Center style={{ height: '100%' }}>
          <Text>Загрузка...</Text>
        </Center>
      );
    }

    if (!isAuthenticated) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
};

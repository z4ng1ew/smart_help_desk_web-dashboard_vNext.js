import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../lib/keycloak/auth-context';

// Mock component to test the hook
const TestComponent = () => {
  const { isAuthenticated, user, token, loading } = useAuth();
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      <div data-testid="auth-status">
        {isAuthenticated ? 'Authenticated' : 'Not authenticated'}
      </div>
      {user && (
        <div data-testid="user-info">
          {user.given_name} {user.family_name}
        </div>
      )}
      {token && (
        <div data-testid="token-info">
          Token present
        </div>
      )}
    </div>
  );
};

// Mock the Keycloak client
jest.mock('../lib/keycloak/keycloak-client', () => ({
  getKeycloakInstance: () => ({
    init: jest.fn().mockResolvedValue(true),
    login: jest.fn().mockResolvedValue(),
    logout: jest.fn().mockResolvedValue(),
    token: 'test-token',
    tokenParsed: {
      given_name: 'John',
      family_name: 'Doe',
      preferred_username: 'johndoe',
      email: 'john.doe@example.com'
    },
    authenticated: true
  })
}));

describe('AuthContext', () => {
  beforeAll(() => {
    // Mock window object for localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn(() => null),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });
  });

  it('provides authentication state', async () => {
    await act(async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );
    });
    
    expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');
    expect(screen.getByTestId('user-info')).toHaveTextContent('John Doe');
    expect(screen.getByTestId('token-info')).toHaveTextContent('Token present');
  });

  it('handles unauthenticated state', async () => {
    // Mock unauthenticated state
    jest.mock('../lib/keycloak/keycloak-client', () => ({
      getKeycloakInstance: () => ({
        init: jest.fn().mockResolvedValue(false),
        login: jest.fn().mockResolvedValue(),
        logout: jest.fn().mockResolvedValue(),
        token: null,
        tokenParsed: null,
        authenticated: false
      })
    }));
    
    await act(async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );
    });
    
    expect(screen.getByTestId('auth-status')).toHaveTextContent('Not authenticated');
  });
});

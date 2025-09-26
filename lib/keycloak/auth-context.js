import React, { createContext, useContext, useState, useEffect } from 'react';
import { getKeycloakInstance } from './keycloak-client';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [keycloak, setKeycloak] = useState(null);

  useEffect(() => {
    const initKeycloak = async () => {
      try {
        const keycloakInstance = getKeycloakInstance();
        setKeycloak(keycloakInstance);
        
        // Добавляем обработчик обновления токена
        keycloakInstance.onTokenExpired = () => {
          keycloakInstance.updateToken(5).then((refreshed) => {
            if (refreshed) {
              setToken(keycloakInstance.token);
              // Сохраняем обновленный токен в localStorage
              if (typeof window !== 'undefined') {
                localStorage.setItem('kc_token', keycloakInstance.token);
              }
            }
          }).catch(() => {
            // Если не удалось обновить токен, выходим из системы
            logout();
          });
        };
        
        const authenticated = await keycloakInstance.init({
          onLoad: 'check-sso',
          silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
          pkceMethod: 'S256'
        });
        
        if (authenticated) {
          setIsAuthenticated(true);
          setUser(keycloakInstance.tokenParsed);
          setToken(keycloakInstance.token);
          
          // Сохраняем токен в localStorage для использования в API запросах
          if (typeof window !== 'undefined') {
            localStorage.setItem('kc_token', keycloakInstance.token);
          }
        }
      } catch (error) {
        console.error('Keycloak initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    if (typeof window !== 'undefined') {
      initKeycloak();
    }
    
    // Очистка при размонтировании
    return () => {
      if (keycloak) {
        keycloak.onTokenExpired = null;
      }
    };
  }, []);

  const login = () => {
    return keycloak.login({
      pkceMethod: 'S256'
    });
  };

  const logout = () => {
    // Удаляем токен из localStorage при выходе
    if (typeof window !== 'undefined') {
      localStorage.removeItem('kc_token');
    }
    return keycloak.logout();
  };

  const value = {
    isAuthenticated,
    user,
    token,
    login,
    logout,
    loading,
    keycloak
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

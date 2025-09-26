// Mock Keycloak utility for testing

// Mock user data
export const mockUser = {
  sub: "1234567890",
  name: "John Doe",
  given_name: "John",
  family_name: "Doe",
  preferred_username: "johndoe",
  email: "john.doe@example.com",
  email_verified: true
};

// Mock token
export const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

// Mock Keycloak instance
export const createMockKeycloak = (overrides = {}) => {
  return {
    init: jest.fn().mockResolvedValue(true),
    login: jest.fn().mockResolvedValue(),
    logout: jest.fn().mockResolvedValue(),
    register: jest.fn().mockResolvedValue(),
    accountManagement: jest.fn().mockResolvedValue(),
    updateToken: jest.fn().mockResolvedValue(true),
    clearToken: jest.fn(),
    isTokenExpired: jest.fn().mockReturnValue(false),
    hasRealmRole: jest.fn().mockReturnValue(true),
    hasResourceRole: jest.fn().mockReturnValue(true),
    loadUserInfo: jest.fn().mockResolvedValue(mockUser),
    token: mockToken,
    tokenParsed: {
      exp: Math.floor(Date.now() / 1000) + 300, // 5 minutes in the future
      iat: Math.floor(Date.now() / 1000),
      sub: mockUser.sub,
      name: mockUser.name,
      given_name: mockUser.given_name,
      family_name: mockUser.family_name,
      preferred_username: mockUser.preferred_username,
      email: mockUser.email,
      email_verified: mockUser.email_verified,
      ...overrides.tokenParsed
    },
    refreshToken: "mock-refresh-token-string",
    idToken: "mock-id-token-string",
    idTokenParsed: {
      exp: Math.floor(Date.now() / 1000) + 300, // 5 minutes in the future
      iat: Math.floor(Date.now() / 1000),
      sub: mockUser.sub,
      name: mockUser.name,
      given_name: mockUser.given_name,
      family_name: mockUser.family_name,
      preferred_username: mockUser.preferred_username,
      email: mockUser.email,
      email_verified: mockUser.email_verified,
      ...overrides.idTokenParsed
    },
    timeSkew: 0,
    authenticated: true,
    userName: mockUser.preferred_username,
    fullName: mockUser.name,
    ...overrides
  };
};

// Mock AuthContext values
export const mockAuthContext = {
  isAuthenticated: true,
  user: mockUser,
  token: mockToken,
  login: jest.fn(),
  logout: jest.fn(),
  loading: false,
  keycloak: createMockKeycloak()
};

// Unauthenticated mock
export const mockUnauthenticatedContext = {
  isAuthenticated: false,
  user: null,
  token: null,
  login: jest.fn(),
  logout: jest.fn(),
  loading: false,
  keycloak: createMockKeycloak({ authenticated: false, token: null })
};

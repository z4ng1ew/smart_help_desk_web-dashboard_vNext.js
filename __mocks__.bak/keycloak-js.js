const Keycloak = jest.fn().mockImplementation(() => {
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
    loadUserInfo: jest.fn().mockResolvedValue({
      sub: "1234567890",
      name: "John Doe",
      given_name: "John",
      family_name: "Doe",
      preferred_username: "johndoe",
      email: "john.doe@example.com",
      email_verified: true
    }),
    token: "mock-token-string",
    tokenParsed: {
      exp: Math.floor(Date.now() / 1000) + 300, // 5 minutes in the future
      iat: Math.floor(Date.now() / 1000),
      sub: "1234567890",
      name: "John Doe",
      given_name: "John",
      family_name: "Doe",
      preferred_username: "johndoe",
      email: "john.doe@example.com",
      email_verified: true,
      realm_access: {
        roles: ["user", "offline_access"]
      },
      resource_access: {
        "account": {
          roles: ["manage-account", "view-profile"]
        }
      }
    },
    refreshToken: "mock-refresh-token-string",
    idToken: "mock-id-token-string",
    idTokenParsed: {
      exp: Math.floor(Date.now() / 1000) + 300, // 5 minutes in the future
      iat: Math.floor(Date.now() / 1000),
      sub: "1234567890",
      name: "John Doe",
      given_name: "John",
      family_name: "Doe",
      preferred_username: "johndoe",
      email: "john.doe@example.com",
      email_verified: true
    },
    timeSkew: 0,
    authenticated: true,
    userName: "johndoe",
    fullName: "John Doe"
  };
});

export default Keycloak;

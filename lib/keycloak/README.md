# Keycloak Integration

This application uses Keycloak for authentication with the Authorization Code + PKCE flow.

## Configuration

The Keycloak configuration is stored in environment variables:

- `NEXT_PUBLIC_KEYCLOAK_URL`: The URL of your Keycloak server
- `NEXT_PUBLIC_KEYCLOAK_REALM`: The realm to use
- `NEXT_PUBLIC_KEYCLOAK_CLIENT_ID`: The client ID

## How it works

1. The application initializes Keycloak on startup with PKCE enabled
2. Users can log in/out through the header navigation
3. Authenticated user information is displayed in the header
4. Protected routes are guarded with the `withAuth` HOC

## Files

- `keycloak-config.js`: Keycloak configuration
- `keycloak-client.js`: Keycloak client instance
- `auth-context.js`: React context for authentication state
- `withAuth.js`: Higher-order component for protecting routes

## Silent Check SSO

The `silent-check-sso.html` file in the public directory is used for silent check-sso functionality.

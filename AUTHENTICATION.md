# Authentication Implementation

This document describes the Keycloak authentication implementation in the Helpdesk application.

## Features Implemented

1. **Keycloak Integration**: The application uses Keycloak for user authentication
2. **Authorization Code + PKCE Flow**: Secure authentication flow for public clients
3. **User Information Display**: Shows the authenticated user's name in the header
4. **Protected Routes**: Certain pages require authentication
5. **Login/Logout Functionality**: Users can log in and out through the UI

## How It Works

### Authentication Flow
1. When the application starts, it initializes Keycloak with PKCE enabled
2. The user can click the "Войти" (Login) button in the header to start the authentication process
3. After successful authentication, the user's name is displayed in the header
4. Users can log out by clicking the logout option in the user menu

### User Information Display
The user's name is displayed in the top right corner of the header. If the user has a first and last name, it will show both. Otherwise, it will fall back to the username or email.

### Protected Routes
The following pages are protected and require authentication:
- Ticket list (`/tickets`)
- Create ticket (`/tickets/create`)
- Statistics (`/stats`)

Unauthenticated users trying to access these pages will be redirected to the home page.

## Technical Details

### Key Files
- `lib/keycloak/auth-context.js`: Provides the authentication context and hooks
- `lib/keycloak/keycloak-client.js`: Initializes the Keycloak client
- `lib/keycloak/keycloak-config.js`: Configuration for Keycloak
- `lib/keycloak/withAuth.js`: Higher-order component for protecting routes
- `components/Layout/Navbar.js`: UI components for login/logout and user display

### Environment Variables
The following environment variables are required (in `.env.local`):
- `NEXT_PUBLIC_KEYCLOAK_URL`: Keycloak server URL
- `NEXT_PUBLIC_KEYCLOAK_REALM`: Keycloak realm
- `NEXT_PUBLIC_KEYCLOAK_CLIENT_ID`: Keycloak client ID

## Keycloak Client Configuration
Make sure your Keycloak client is configured with:
- Access Type: public
- Standard Flow Enabled: true
- PKCE Enabled: true

## Silent Check SSO
The application uses silent check-sso for automatic session management. The required `silent-check-sso.html` file is located in the `public` directory.

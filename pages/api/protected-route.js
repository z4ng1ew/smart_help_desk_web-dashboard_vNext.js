// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { getKeycloakToken } from '../../lib/keycloak/token-utils';

export default function handler(req, res) {
  // In a real implementation, you would verify the token here
  const token = getKeycloakToken();
  
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // In a real implementation, you would verify the token with Keycloak
  // For now, we'll just return mock data
  res.status(200).json({
    message: 'This is protected data',
    token: token ? 'Token present' : 'No token',
    data: [
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' }
    ]
  });
}

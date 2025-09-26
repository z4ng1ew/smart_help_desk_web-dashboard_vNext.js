import Keycloak from 'keycloak-js';
import keycloakConfig from './keycloak-config';

let keycloakInstance = null;

export const getKeycloakInstance = () => {
  if (!keycloakInstance) {
    keycloakInstance = new Keycloak(keycloakConfig);
  }
  return keycloakInstance;
};

export default getKeycloakInstance;

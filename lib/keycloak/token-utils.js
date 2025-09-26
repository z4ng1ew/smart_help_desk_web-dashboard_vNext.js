// Utility functions for working with Keycloak tokens

/**
 * Get the Keycloak token from localStorage
 * @returns {string|null} The token or null if not found
 */
export const getKeycloakToken = () => {
  if (typeof window === 'undefined') {
    return null;
  }
  
  return localStorage.getItem('kc_token');
};

/**
 * Add Keycloak token to request headers
 * @param {Object} headers - Existing headers
 * @returns {Object} Headers with Keycloak token added
 */
export const addKeycloakTokenToHeaders = (headers = {}) => {
  const token = getKeycloakToken();
  
  if (token) {
    return {
      ...headers,
      'Authorization': `Bearer ${token}`
    };
  }
  
  return headers;
};

/**
 * Create an authenticated fetch request with Keycloak token
 * @param {string} url - The URL to fetch
 * @param {Object} options - Fetch options
 * @returns {Promise} The fetch promise
 */
export const authenticatedFetch = (url, options = {}) => {
  const headers = addKeycloakTokenToHeaders(options.headers);
  
  return fetch(url, {
    ...options,
    headers
  });
};

/**
 * Check if the user is authenticated
 * @returns {boolean} True if authenticated, false otherwise
 */
export const isAuthenticated = () => {
  return !!getKeycloakToken();
};

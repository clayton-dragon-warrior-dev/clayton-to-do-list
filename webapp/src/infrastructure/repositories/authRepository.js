import apiClient from '../http/apiClient';

/**
 * @returns {Promise<{ id: number, name: string, email: string } | null>}
 */
export async function getCurrentUser() {
  try {
    const { data } = await apiClient.get('/user');
    return data;
  } catch (err) {
    if (err.response?.status === 401) return null;
    throw err;
  }
}

/**
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ user: { id: number, name: string, email: string } }>}
 */
export async function login({ email, password }) {
  const { data } = await apiClient.post('/login', { email, password });
  return data;
}

/**
 * @returns {Promise<void>}
 */
export async function logout() {
  await apiClient.post('/logout');
}

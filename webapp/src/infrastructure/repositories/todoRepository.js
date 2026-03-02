import apiClient from '../http/apiClient';
import { TodoEntity } from '../../domain/entities/Todo';

const BASE = '/api/todos';

/**
 * @returns {Promise<import('../../domain/entities/Todo').TodoListResponse>}
 */
export async function listTodos({ page = 1, perPage = 15, completed = null } = {}) {
  const params = new URLSearchParams({ page: String(page), per_page: String(perPage) });
  if (completed === true) params.set('completed', 'true');
  if (completed === false) params.set('completed', 'false');
  const { data } = await apiClient.get(`${BASE}?${params}`);
  return {
    ...data,
    data: (data.data ?? []).map(TodoEntity.fromApi),
  };
}

/**
 * @param {{ title: string, completed?: boolean }} payload
 * @returns {Promise<import('../../domain/entities/Todo').Todo>}
 */
export async function createTodo({ title, completed = false }) {
  const { data } = await apiClient.post(BASE, { title, completed });
  return TodoEntity.fromApi(data);
}

/**
 * @param {number} id
 * @returns {Promise<import('../../domain/entities/Todo').Todo|null>}
 */
export async function getTodo(id) {
  try {
    const { data } = await apiClient.get(`${BASE}/${id}`);
    return TodoEntity.fromApi(data);
  } catch (err) {
    if (err.response?.status === 404) return null;
    throw err;
  }
}

/**
 * @param {number} id
 * @param {boolean} completed
 * @returns {Promise<import('../../domain/entities/Todo').Todo|null>}
 */
export async function markTodoCompleted(id, completed) {
  try {
    const { data } = await apiClient.put(`${BASE}/${id}/completed`, { completed });
    return TodoEntity.fromApi(data);
  } catch (err) {
    if (err.response?.status === 404) return null;
    throw err;
  }
}

/**
 * @param {number} id
 * @param {{ title?: string, completed?: boolean }} payload
 * @returns {Promise<import('../../domain/entities/Todo').Todo|null>}
 */
export async function updateTodo(id, payload) {
  try {
    const { data } = await apiClient.put(`${BASE}/${id}`, payload);
    return TodoEntity.fromApi(data);
  } catch (err) {
    if (err.response?.status === 404) return null;
    throw err;
  }
}

/**
 * @param {number} id
 * @returns {Promise<boolean>}
 */
export async function deleteTodo(id) {
  try {
    await apiClient.delete(`${BASE}/${id}`);
    return true;
  } catch (err) {
    if (err.response?.status === 404) return false;
    throw err;
  }
}

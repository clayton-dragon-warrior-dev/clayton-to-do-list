import { useState, useEffect, useCallback } from 'react';
import * as todoRepo from '../../../infrastructure/repositories/todoRepository';
import { getErrorMessage, ERROR_MESSAGES } from '../../../infrastructure/constants/messages';

export function useTodosUseCase(filter = 'all') {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, per_page: 15 });
  const [loadingMore, setLoadingMore] = useState(false);

  const completedParam = filter === 'completed' ? true : filter === 'pending' ? false : null;

  const fetchTodos = useCallback(async (page = 1, append = false) => {
    try {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError(null);
      const result = await todoRepo.listTodos({
        page,
        perPage: 15,
        completed: completedParam,
      });
      if (append) {
        setTodos((prev) => [...prev, ...result.data]);
      } else {
        setTodos(result.data);
      }
      setPagination({
        current_page: result.current_page,
        last_page: result.last_page,
        per_page: result.per_page,
      });
    } catch (err) {
      setError(getErrorMessage(err, ERROR_MESSAGES.loadTasks));
      if (!append) setTodos([]);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [completedParam]);

  useEffect(() => {
    fetchTodos(1);
  }, [fetchTodos]);

  const addTodo = useCallback(async (title) => {
    try {
      setError(null);
      const created = await todoRepo.createTodo({ title });
      setTodos((prev) => [created, ...prev]);
      return true;
    } catch (err) {
      setError(getErrorMessage(err, ERROR_MESSAGES.createTask));
      return false;
    }
  }, []);

  const updateTodo = useCallback(async (id, payload) => {
    try {
      setError(null);
      const isOnlyCompleted =
        Object.keys(payload).length === 1 && typeof payload.completed === 'boolean';
      const updated = isOnlyCompleted
        ? await todoRepo.markTodoCompleted(id, payload.completed)
        : await todoRepo.updateTodo(id, payload);
      if (updated) {
        setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
        return true;
      }
      return false;
    } catch (err) {
      setError(getErrorMessage(err, ERROR_MESSAGES.updateTask));
      return false;
    }
  }, []);

  const deleteTodo = useCallback(async (id) => {
    try {
      setError(null);
      const ok = await todoRepo.deleteTodo(id);
      if (ok) {
        setTodos((prev) => prev.filter((t) => t.id !== id));
        return true;
      }
      return false;
    } catch (err) {
      setError(getErrorMessage(err, ERROR_MESSAGES.deleteTask));
      return false;
    }
  }, []);

  const loadMore = useCallback(() => {
    if (pagination.current_page >= pagination.last_page || loadingMore) return;
    fetchTodos(pagination.current_page + 1, true);
  }, [pagination, loadingMore, fetchTodos]);

  return {
    todos,
    loading,
    error,
    setError,
    pagination,
    loadingMore,
    hasMore: pagination.current_page < pagination.last_page,
    addTodo,
    updateTodo,
    deleteTodo,
    loadMore,
  };
}

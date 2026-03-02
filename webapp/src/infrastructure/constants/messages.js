
export const ERROR_MESSAGES = {
  loadTasks: 'Erro ao carregar tarefas.',
  createTask: 'Erro ao criar tarefa.',
  updateTask: 'Erro ao atualizar tarefa.',
  deleteTask: 'Erro ao remover tarefa.',
  login: 'E-mail ou senha incorretos. Tente novamente.',
  sessionExpired: 'Sua sessão expirou. Faça login novamente.',
  generic: 'Algo deu errado. Tente novamente.',
};

/**
 * @param {import('axios').AxiosError} err
 * @param {string} fallback
 * @returns {string}
 */
export function getErrorMessage(err, fallback = ERROR_MESSAGES.generic) {
  const status = err?.response?.status;
  if (status === 401) return ERROR_MESSAGES.sessionExpired;

  const data = err?.response?.data;
  if (!data) return err?.message || fallback;
  if (data.message && typeof data.message === 'string') return data.message;
  const firstError = data.errors && typeof data.errors === 'object';
  if (firstError) {
    const keys = Object.keys(data.errors);
    const first = keys[0];
    const msg = Array.isArray(data.errors[first]) ? data.errors[first][0] : data.errors[first];
    if (msg) return msg;
  }
  return fallback;
}

/**
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 * @property {string} [created_at]
 * @property {string} [updated_at]
 */

/**
 * @typedef {Object} TodoListResponse
 * @property {Todo[]} data
 * @property {number} current_page
 * @property {number} last_page
 * @property {number} per_page
 * @property {number} total
 */

export const TodoEntity = {
  /**
   * @param {Todo} data
   * @returns {Todo}
   */
  fromApi(data) {
    return {
      id: data.id,
      title: data.title ?? '',
      completed: Boolean(data.completed),
      created_at: data.created_at,
      updated_at: data.updated_at,
    };
  },
};

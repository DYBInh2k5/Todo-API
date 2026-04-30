// In-memory store (no database needed)
let todos = [
  { id: 1, title: 'Buy groceries', completed: false, createdAt: new Date().toISOString() },
  { id: 2, title: 'Read a book', completed: false, createdAt: new Date().toISOString() },
];

let nextId = 3;

module.exports = {
  getAll: () => todos,
  getById: (id) => todos.find((t) => t.id === id),
  create: (title) => {
    const todo = { id: nextId++, title, completed: false, createdAt: new Date().toISOString() };
    todos.push(todo);
    return todo;
  },
  update: (id, changes) => {
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) return null;
    todos[index] = { ...todos[index], ...changes };
    return todos[index];
  },
  remove: (id) => {
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) return false;
    todos.splice(index, 1);
    return true;
  },
};

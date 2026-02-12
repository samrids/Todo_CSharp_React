import axios from 'axios';

const API_URL = import.meta.env.VITE_BACKEND_API_URL;

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const todoService = {
    // Get all todos
    getAllTodos: async () => {
        const response = await api.get('/api/todo');
        return response.data;
    },

    // Get todo by ID
    getTodoById: async (id) => {
        const response = await api.get(`/api/todo/${id}`);
        return response.data;
    },

    // Get completed todos
    getCompletedTodos: async () => {
        const todos = await todoService.getAllTodos();
        return todos.filter(todo => todo.isCompleted);
    },

    // Get incomplete todos
    getIncompleteTodos: async () => {
        const todos = await todoService.getAllTodos();
        return todos.filter(todo => !todo.isCompleted);
    },

    // Create new todo
    createTodo: async (todoData) => {
        const response = await api.post('/api/todo', todoData);
        return response.data;
    },

    // Update todo
    updateTodo: async (id, todoData) => {
        const response = await api.put(`/api/todo/${id}`, todoData);
        return response.data;
    },

    // Delete todo
    deleteTodo: async (id) => {
        const response = await api.delete(`/api/todo/${id}`);
        return response.data;
    },
};

export default todoService;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import TodoList from './pages/TodoList';
import AddTodo from './pages/AddTodo';
import EditTodo from './pages/EditTodo';
import ViewTodo from './pages/ViewTodo';
import CompletedTodos from './pages/CompletedTodos';
import IncompleteTodos from './pages/IncompleteTodos';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<TodoList />} />
          <Route path="add" element={<AddTodo />} />
          <Route path="edit/:id" element={<EditTodo />} />
          <Route path="view/:id" element={<ViewTodo />} />
          <Route path="completed" element={<CompletedTodos />} />
          <Route path="incomplete" element={<IncompleteTodos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

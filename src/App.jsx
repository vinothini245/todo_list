import { useState, useEffect } from 'react';
import AddTodo from './AddTodo';
import TodoList from './TodoList';
import TodoModal from './TodoModal';
import './App.css';

function App() {
  // Initialize state from localStorage
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch (error) {
      console.error('Error loading todos:', error);
      return [];
    }
  });

  const [selectedTodo, setSelectedTodo] = useState(null);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    setSelectedTodo(null);
  };

  const updateTodo = (id, newText) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
    if (selectedTodo && selectedTodo.id === id) {
      setSelectedTodo({ ...selectedTodo, text: newText });
    }
  };

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const openModal = (todo) => {
    setSelectedTodo(todo);
  };

  const closeModal = () => {
    setSelectedTodo(null);
  };

  return (
    <div className="app">
      <h1 className="todo">Todo List</h1>
      <AddTodo onAdd={addTodo} />
      <div className="list-header">
        <h2>My Tasks</h2>
        <span className="todo-count">Total: <strong>{todos.length}</strong></span>
      </div>
      <TodoList todos={todos} onDelete={deleteTodo} onUpdate={updateTodo} onToggleComplete={toggleComplete} onOpenModal={openModal} />
      {selectedTodo && (
        <TodoModal
          todo={selectedTodo}
          onClose={closeModal}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
      )}
    </div>
  );
}

export default App;

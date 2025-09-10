import { useState, useCallback, useEffect } from 'react';
import TodoForm from './components/TodoForm';

import TodoList from './components/TodoList';
import './App.css'

function App() {
  // Load todos from localStorage on initial render
  const [todos, setTodos] = useState(() => {
    try {
      const localData = localStorage.getItem('todos');
      // Parse stored json or if none return an empty array
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Failed to parse todos from localStorage", error);
      return [];
    }
  });

  // Save todos to localStorage whenever the todos state changes
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text) => {
    setTodos(prev => [...prev, { id: Date.now(), text, completed: false }]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);



  return (
    <>
      <div className="App">
           <h1>Todo List</h1>
           <TodoForm onSubmit={addTodo} />
           <TodoList 
             todos={todos} 
             onToggle={toggleTodo} 
             onDelete={deleteTodo} 
           />
         </div>
      
    </>
  )
}

export default App

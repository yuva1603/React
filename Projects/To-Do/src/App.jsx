import React, { useState, useEffect } from 'react';
import './App.css'; // Assuming you have some basic CSS

function App() {
  // 1. STATE: Where we store our data
  // We initialize state with data from LocalStorage if it exists
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('myTodos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState('');

  // 2. EFFECT: Save to LocalStorage whenever 'todos' changes
  useEffect(() => {
    localStorage.setItem('myTodos', JSON.stringify(todos));
  }, [todos]);

  // 3. HANDLERS: Functions to manipulate state
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return; // Prevent empty tasks
    const newTodo = {
      id: Date.now(), // Simple unique ID
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]); // Add new item to existing array
    setInputValue(''); // Clear input
  };

  const toggleComplete = (id) => {
    // Map through todos, find the one with matching ID, flip its status
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    // Filter out the item that needs to be deleted
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className='text-teal-700 p-3 text-2xl bg-black'>My Tasks</h1>
      
      {/* Input Form */}
      <form onSubmit={handleAddTodo} className="todo-form bg-amber-500 p-4 rounded-lg mb-4">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      {/* Todo List */}
      <ul className="todo-list bg-fuchsia-700 p-4 rounded-lg">
        {todos.length === 0 && <p>No tasks yet! Add one above.</p>}
        
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => toggleComplete(todo.id)}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
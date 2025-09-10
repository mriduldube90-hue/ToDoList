import React, { useState, useCallback } from 'react';

const TodoForm = ({ onSubmit }) => {
  const [input, setInput] = useState('');

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    onSubmit(input);
    setInput('');
  }, [input, onSubmit]);

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        className="todo-input"
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default React.memo(TodoForm);

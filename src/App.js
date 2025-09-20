import React, { useState } from 'react';
import './App.css';

function TodoApp() {
  // State to store the current input and tasks
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Function to add a task
  const addTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask('');
    } else {
      alert('Please enter a task.');
    }
  };

  // Function to remove a task
  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="TodoApp">
      <h1>Todo List</h1>
      {/* Input field for task */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      {/* Button to add task */}
      <button onClick={addTask}>Add</button>

      {/* List of tasks */}
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            {/* Delete button for each task */}
            <button onClick={() => removeTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;

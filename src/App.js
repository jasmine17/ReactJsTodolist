import React, { useState } from 'react';

function App() {
   const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>My To-Do List</h1>
      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button
        onClick={() => {
          setTasks([...tasks, task]);
          setTask('');
        }}
      >
        Add Task
      </button>
      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import './App.css';
 
function App() {
  // 1. Inicialize o estado já lendo do localStorage para evitar conflitos de useEffect
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [input, setInput] = useState('');
 
  // 2. Salva sempre que tasks mudar
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
 
  const addTask = () => {
    if (input.trim() === '') return; // Evita tarefas vazias
    const newTask = { text: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput('');
  };
 
  // 3. Movi a função para fora de addTask
  const toggleComplete = (index) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(newTasks);
  };
 
  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };
 
  return (
    <div className="App">
      <h1>To-Do List</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nova tarefa"
      />
      <button onClick={addTask}>Adicionar</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} className="todo-item">
            <span
              className={task.completed ? 'completed' : ''}
              onClick={() => toggleComplete(index)}
              style={{ cursor: 'pointer', textDecoration: task.completed ? 'line-through' : 'none' }}
            >
              {task.text}
            </span>
            <button onClick={() => removeTask(index)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
 
export default App;
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [task,setTask] = useState('')
  const [taskList,setTaskList] = useState([])
  
  const addTask = () => {
    if(task.trim()=== '')
    {
      return;
    }
    setTaskList([...taskList, task])
    setTask('')
  }

  const deleteTask = (index) => {
    const updatedTaskList = taskList.filter((item, i) => i !== index);
    setTaskList(updatedTaskList)
  };

  return (
    <>
      <div className="container">
      <h1>Todo List</h1>

      <input type="text" value={task} onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task" />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {taskList.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
      </div>

    </>
  );
}

export default App

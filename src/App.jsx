import { useEffect, useState } from "react";
import ProgressTracker from "./components/ProgressTracker";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./components/style.css";
export default function App()
{

  const [tasks,setTasks]=useState([]);//hold all tasks

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  },[tasks])//Whenever tasks variable is updated the component is render then at the time of rendering the useefffect is also called


  const addTask=(task)=>{
      setTasks([...tasks,task])
  };
  const updateTask=(index,updatedTask)=>{
    const newTasks=[...tasks];
    newTasks[index]=updatedTask;
    setTasks(newTasks);
  };

  const deleteTask=(index)=>{
    const newTasks=tasks.filter((_,i)=>i!==index);
    setTasks(newTasks);
  };
  const clearTasks=()=>setTasks([]);
 
  return (
    <div className="App">
     <header className="header">
  <div className="header-container">
    <h1 className="header-title">
      ToDo<span className="highlight">List</span>
    </h1>
    <p className="header-subtitle">Your friendly task Manager</p>
  </div>
</header>
      <TaskForm addTask={addTask}/>
      <ProgressTracker tasks={tasks}/>
      <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask}/>
      {tasks.length>0 && (<button onClick={clearTasks}>Clear All Tasks</button>)}
    </div>
  )
}
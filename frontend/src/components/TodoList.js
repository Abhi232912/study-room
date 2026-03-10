import { useState } from "react";
import "../style/todolist.css";

function TodoList({setCurrentPage}) {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const addTask = () => {

    if(title === "" || startTime === "" || endTime === "") return;

    const newTask = {
      id: Date.now(),
      title,
      startTime,
      endTime,
      completed:false
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setStartTime("");
    setEndTime("");
  };

  const toggleTask = (id) => {

    setTasks(
      tasks.map(task =>
        task.id === id
        ? {...task, completed: !task.completed}
        : task
      )
    );
  };

  const deleteTask = (id) => {

    setTasks(tasks.filter(task => task.id !== id));

  };

  return (
    

    <div className="todo-page">

      <h1>Study Planner</h1>

      <div className="todo-input">

        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <input
          type="time"
          value={startTime}
          onChange={(e)=>setStartTime(e.target.value)}
        />

        <input
          type="time"
          value={endTime}
          onChange={(e)=>setEndTime(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>


      <div className="task-list">

        {tasks.length === 0 && (
          <p className="empty">No tasks yet</p>
        )}

        {tasks.map(task => (

          <div
            key={task.id}
            className={`task-card ${task.completed ? "done" : ""}`}
          >

            <div className="task-info">

              <h3>{task.title}</h3>

              <p>
                {task.startTime} - {task.endTime}
              </p>

            </div>

            <div className="task-actions">

              <button
                className="complete"
                onClick={()=>toggleTask(task.id)}
              >
                {task.completed ? "Undo" : "Done"}
              </button>

              <button
                className="delete"
                onClick={()=>deleteTask(task.id)}
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>
         <button
        className="back-home-btn"
        onClick={() => setCurrentPage("home")}
      >
        ← Back to Home
      </button>

    </div>

  );

}

export default TodoList;
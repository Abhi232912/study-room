import { useState, useEffect } from "react";
import "../style/todolist.css";

function TodoList({ setCurrentPage }) {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    fetch(`http://localhost:5000/api/tasks/${user.id}`)
      .then(res => res.json())
      .then(data => {

        if (data.success) {
          setTasks(data.tasks);
        }

      });

  }, []);

  const addTask = async () => {

    if (title === "" || startTime === "" || endTime === "") return;

    const res = await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: user.id,
        title,
        startTime,
        endTime
      })
    });

    const data = await res.json();

    if (data.success) {

      const newTask = {
        id: Date.now(),
        title,
        start_time: startTime,
        end_time: endTime,
        completed: false
      };

      setTasks([...tasks, newTask]);

    }

    setTitle("");
    setStartTime("");
    setEndTime("");

  };

  const toggleTask = async (id, currentStatus) => {

    const newStatus = !currentStatus;

    const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        completed: newStatus
      })
    });

    const data = await res.json();

    if (data.success) {

      setTasks(
        tasks.map(task =>
          task.id === id
            ? { ...task, completed: newStatus }
            : task
        )
      );

    }

  };

  const deleteTask = async (id) => {

    const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE"
    });

    const data = await res.json();

    if (data.success) {
      setTasks(tasks.filter(task => task.id !== id));
    }

  };

  return (


    <div className="todo-page">

      <h1>Study Planner</h1>

      <div className="todo-input">

        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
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
                {task.start_time} - {task.end_time}
              </p>

            </div>

            <div className="task-actions">

              <button
                className="complete"
                onClick={() => toggleTask(task.id, task.completed)}
              >
                {task.completed ? "Undo" : "Done"}
              </button>

              <button
                className="delete"
                onClick={() => deleteTask(task.id)}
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
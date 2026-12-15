import { useState, useEffect } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");

      setTasks(response.data);
      setError("");
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setError("Unable to load tasks. Please try again.");
    }
  };

  // Run when the component loads
  useEffect(() => {
    fetchTasks();
  }, []);


  const handleAddTask = async (e) => {
  e.preventDefault();

  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();

  if (!trimmedTitle) {
    setError("Task title is required");
    return;
  }

  if (trimmedTitle.length > 100) {
    setError("Title cannot exceed 100 characters");
    return;
  }

  if (trimmedDescription.length > 1000) {
    setError("Description cannot exceed 1000 characters");
    return;
  }

  setLoading(true);

  try {
    await api.post("/tasks", {
  title: trimmedTitle,
  description: trimmedDescription
});

    setTitle("");
    setDescription("");
    setError("");

    fetchTasks();

  } catch (error) {
    setError(
      error.response?.data?.message || "Unable to add task"
    );
  }
  finally {
    setLoading(false);
  }
};

  const handleToggleComplete = async (task) => {
    try {
      await api.put(`/tasks/${task._id}`, {
  completed: !task.completed
});

      fetchTasks();
    } catch (error) {
      setError("Unable to update task status");
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const handleEditTask = async (task) => {
  const newTitle = window.prompt("Edit task title:", task.title);

  if (newTitle === null) return;

  const newDescription = window.prompt(
    "Edit task description:",
    task.description || ""
  );

  if (newDescription === null) return;

  if (!newTitle.trim()) {
    setError("Task title is required");
    return;
  }

  try {
    await api.put(`/tasks/${task._id}`, {
  title: newTitle.trim(),
  description: newDescription
});

    setError("");
    fetchTasks();
  } catch (error) {
    setError(
      error.response?.data?.message || "Unable to edit task"
    );
  }
};

  const handleDeleteTask = async (taskId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/tasks/${taskId}`);

    setError("");
    fetchTasks();
  } catch (error) {
    setError("Unable to delete task");
  }
};

  const filteredTasks = tasks.filter((task) => {
  if (filter === "completed") return task.completed;
  if (filter === "pending") return !task.completed;
  return true;
});

  return (
    <div className="app">
      <header className="header">
        <h1>Task Manager</h1>
        <p>Organize your work, achieve your goals.</p>
      </header>

      <main className="container">

        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>
        </section>

        <section className="task-form">
  <h2>Add New Task</h2>

  <form onSubmit={handleAddTask}>
    <input
      type="text"
      placeholder="Enter task title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <textarea
      placeholder="Enter task description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />

    <button type="submit" disabled={loading}>
      {loading ? "Adding..." : "Add Task"}
    </button>
  </form>
</section>

        <section className="task-list">
          <h2>My Tasks</h2>
          <div className="filters">
  <button
    className={filter === "all" ? "active" : ""}
    onClick={() => setFilter("all")}
    aria-pressed={filter === "all"}
  >
    All
  </button>

  <button
    className={filter === "pending" ? "active" : ""}
    onClick={() => setFilter("pending")}
    aria-pressed={filter === "pending"}
  >
    Pending
  </button>

  <button
    className={filter === "completed" ? "active" : ""}
    onClick={() => setFilter("completed")}
    aria-pressed={filter === "completed"}
  >
    Completed
  </button>
</div>

          {error && <p>{error}</p>}

          {tasks.length === 0 && !error ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (
            filteredTasks.map((task, index) => (
              <div className="task-item" key={task._id}>
                <h3>{index + 1}. {task.title}</h3>
                <p>{task.description}</p>
                <span>
                  {task.completed ? "Completed" : "Pending"}
                </span>

                <button onClick={() => handleToggleComplete(task)}>
                  {task.completed ? "Mark Pending" : "Mark Complete"}
                </button>

                <button onClick={() => handleEditTask(task)}>
                  Edit
                </button>

                <button onClick={() => handleDeleteTask(task._id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

      </main>
    </div>
  );
}

export default App;
import { useState } from "react";

const initialTasks = [
  { id: 1, text: "Plan the day's priorities", completed: true },
  { id: 2, text: "Review project notes", completed: false },
  { id: 3, text: "Take a 15 minute walk", completed: false },
];

const filters = ["All", "Active", "Completed"];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m7 12.5 3.2 3.2L17.5 8"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 5v14M5 12h14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M9 6V4.8c0-.44.36-.8.8-.8h4.4c.44 0 .8.36.8.8V6m-8 0h10m-9 0 .65 12.1c.04.52.47.9.99.9h5.72c.52 0 .95-.38.99-.9L16 6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TaskItem = ({ task, onToggle, onDelete }) => (
  <li className={`todo-item${task.completed ? " todo-item--completed" : ""}`}>
    <button
      className="todo-item__check"
      type="button"
      onClick={() => onToggle(task.id)}
      aria-label={
        task.completed
          ? `Mark "${task.text}" as active`
          : `Mark "${task.text}" as completed`
      }
      aria-pressed={task.completed}
    >
      {task.completed && <CheckIcon />}
    </button>
    <span className="todo-item__text">{task.text}</span>
    <button
      className="todo-item__delete"
      type="button"
      onClick={() => onDelete(task.id)}
      aria-label={`Delete "${task.text}"`}
    >
      <TrashIcon />
    </button>
  </li>
);

const EmptyState = ({ filter }) => (
  <div className="todo-empty">
    <span className="todo-empty__icon">
      <CheckIcon />
    </span>
    <h3>{filter === "Completed" ? "Nothing completed yet" : "All clear!"}</h3>
    <p>
      {filter === "Completed"
        ? "Completed tasks will appear here."
        : "Add a task above to get your day moving."}
    </p>
  </div>
);

export const Main = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("All");

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = newTask.trim();

    if (!text) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), text, completed: false },
    ]);
    setNewTask("");
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  const clearCompleted = () => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => !task.completed),
    );
  };

  const formattedDate = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <main className="todo-page">
      <section className="todo-shell" aria-labelledby="todo-heading">
        <div className="todo-intro">
          <p className="todo-intro__eyebrow">{formattedDate}</p>
          <h1 id="todo-heading">Make today count.</h1>
          <p>Keep your priorities clear and your momentum moving.</p>
        </div>

        <div className="todo-layout">
          <aside className="todo-summary" aria-label="Task progress">
            <div className="todo-summary__top">
              <span className="todo-summary__label">Today&apos;s progress</span>
              <strong>{progress}%</strong>
            </div>
            <div
              className="todo-summary__track"
              role="progressbar"
              aria-label="Completed tasks"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={progress}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="todo-summary__counts">
              <div>
                <strong>{activeCount}</strong>
                <span>Active</span>
              </div>
              <div>
                <strong>{completedCount}</strong>
                <span>Done</span>
              </div>
            </div>
          </aside>

          <div className="todo-card">
            <form className="todo-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="new-task">
                Add a new task
              </label>
              <input
                id="new-task"
                type="text"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="What needs to get done?"
                autoComplete="off"
              />
              <button type="submit" disabled={!newTask.trim()}>
                <PlusIcon />
                <span>Add task</span>
              </button>
            </form>

            <div className="todo-toolbar">
              <div className="todo-filters" aria-label="Filter tasks">
                {filters.map((filterName) => (
                  <button
                    key={filterName}
                    type="button"
                    className={filter === filterName ? "is-active" : ""}
                    onClick={() => setFilter(filterName)}
                    aria-pressed={filter === filterName}
                  >
                    {filterName}
                  </button>
                ))}
              </div>
              {completedCount > 0 && (
                <button
                  className="todo-clear"
                  type="button"
                  onClick={clearCompleted}
                >
                  Clear completed
                </button>
              )}
            </div>

            {filteredTasks.length > 0 ? (
              <ul className="todo-list">
                {filteredTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))}
              </ul>
            ) : (
              <EmptyState filter={filter} />
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

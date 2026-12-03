
import { useState } from "react";
import "./Calendar.css";

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Calendar() {
  const today = new Date();
  const todayKey = getDateKey(today);
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskName, setTaskName] = useState("");
  const [taskCourse, setTaskCourse] = useState("");
  const [error, setError] = useState("");

  // Month navigation
  const changeMonth = (direction) => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + direction,
        1
      )
    );
  };

  // Generate calendar days
  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  );

  const calendarStart = new Date(
    firstDay.getFullYear(),
    firstDay.getMonth(),
    1 - firstDay.getDay()
  );

  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    return new Date(
      calendarStart.getFullYear(),
      calendarStart.getMonth(),
      calendarStart.getDate() + index
    );
  });

  // Get tasks for selected day
  const selectedTasks = tasks.filter(
    (task) => task.date === selectedDate
  );

  // Count tasks for each day
  const getTasksCount = (date) => {
    return tasks.filter(
      (task) => task.date === getDateKey(date)
    ).length;
  };

  // Open add modal
  const openAddModal = () => {
    setEditingTask(null);
    setTaskName("");
    setTaskCourse("");
    setError("");
    setShowModal(true);
  };

  // Open edit modal
  const openEditModal = (task) => {
    setEditingTask(task);
    setTaskName(task.name);
    setTaskCourse(task.course);
    setError("");
    setShowModal(true);
  };

  // Add or edit task
  const saveTask = () => {
    if (taskName.trim() === "") {
    setError("Please enter a task name!");
    return;
  }

  if (!editingTask && selectedDate < todayKey) {
    setError("You cannot add a task to a past date!");
    return;
  }
    if (taskName.trim() === "") {
      setError("Please enter a task name!");
      return;
    }

    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                name: taskName.trim(),
                course: taskCourse.trim()
              }
            : task
        )
      );
    } else {
      const newTask = {
        id: Date.now(),
        name: taskName.trim(),
        course: taskCourse.trim(),
        date: selectedDate,
        completed: false
      };

      setTasks([...tasks, newTask]);
    }

    closeModal();
  };

  // Toggle task
  const toggleTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setTaskName("");
    setTaskCourse("");
    setError("");
  };

  return (
    <div className="calendar-page">

      <div className="calendar-header">
        <div>
          <p className="calendar-breadcrumb">Dashboard / Calendar</p>
          <h2>Calendar</h2>
          <p className="calendar-description">
            Organize your daily tasks and keep track of your deadlines
          </p>
        </div>
      </div>

      {/* Calendar */}
      <div className="calendar-card">

        <div className="calendar-toolbar">
          <div>
            <h3>
              {currentMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric"
              })}
            </h3>
            <p>Monthly overview of your tasks</p>
          </div>

          <div className="calendar-navigation">
            <button onClick={() => changeMonth(-1)}>
              &#8249;
            </button>

            <button
              onClick={() => {
                setCurrentMonth(
                  new Date(today.getFullYear(), today.getMonth(), 1)
                );
                setSelectedDate(todayKey);
              }}
            >
              Today
            </button>

            <button onClick={() => changeMonth(1)}>
              &#8250;
            </button>
          </div>
        </div>

        <div className="calendar-grid-scroll">
          <div className="calendar-grid">

            {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(
              (day) => (
                <div key={day} className="calendar-weekday">
                  {day}
                </div>
              )
            )}

            {calendarDays.map((date) => {
              const dateKey = getDateKey(date);
              const isCurrentMonth =
                date.getMonth() === currentMonth.getMonth();

              const isToday = dateKey === todayKey;
              const isPast = dateKey < todayKey;
              const isSelected = dateKey === selectedDate;
              const taskCount = getTasksCount(date);

              return (
                <button
                  key={dateKey}
                  className={`calendar-day
                    ${!isCurrentMonth ? "other-month" : ""}
                    ${isToday ? "today" : ""}
                    ${isPast ? "past-day" : ""}
                    ${isSelected ? "selected-day" : ""}
                  `}
                  onClick={() => setSelectedDate(dateKey)}
                >
                  <span className="calendar-day-number">
                    {date.getDate()}
                  </span>

                  {taskCount > 0 && (
                    <span className="calendar-task-count">
                      {taskCount} {taskCount === 1 ? "Task" : "Tasks"}
                    </span>
                  )}
                </button>
              );
            })}

          </div>
        </div>
      </div>

      {/* Selected Day Tasks */}
      <div className="selected-day-card">

        <div className="selected-day-header">
          <div>
            <p className="selected-day-label">Selected Day</p>
            <h3>
              {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                "en-US",
                {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric"
                }
              )}
            </h3>
            <span>
              {selectedTasks.length}{" "}
              {selectedTasks.length === 1 ? "Task" : "Tasks"}
            </span>
          </div>

          <button className="calendar-add-btn" onClick={openAddModal} disabled={selectedDate < todayKey}>
            + Add Task
          </button>
        </div>

        <div className="calendar-tasks-list">

          {selectedTasks.length === 0 ? (
            <div className="calendar-empty">
              <p>No tasks for this day</p>
              <span>Add a task to organize your day</span>
            </div>
          ) : (
            selectedTasks.map((task) => (
              <div key={task.id} className="calendar-task-item">

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                <div className="calendar-task-info">
                  <span className={task.completed ? "completed-task" : ""}>
                    {task.name}
                  </span>

                  {task.course && (
                    <small>{task.course}</small>
                  )}
                </div>

                <div className="calendar-task-actions">
                  <button
                    className="edit-task-btn"
                    onClick={() => openEditModal(task)}
                    title="Edit task"
                  >
                    Edit
                  </button>

                  <button
                    className="delete-task-btn"
                    onClick={() => deleteTask(task.id)}
                    title="Delete task"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))
          )}

        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="calendar-modal-overlay">

          <div className="calendar-modal">

            <div className="calendar-modal-header">
              <div>
                <h3>{editingTask ? "Edit Task" : "Add New Task"}</h3>
                <p>
                  {editingTask
                    ? "Update your task information"
                    : "Enter your task information"}
                </p>
              </div>

              <button
                className="calendar-modal-close"
                onClick={closeModal}
              >
                ×
              </button>
            </div>

            <div className="calendar-modal-form">

              <label>Task Name</label>
              <input
                type="text"
                placeholder="e.g. Study Operating Systems"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />

              <label>Course (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Operating Systems"
                value={taskCourse}
                onChange={(e) => setTaskCourse(e.target.value)}
              />

              <label>Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                disabled={Boolean(editingTask)}
              />

              {error && (
                <p className="calendar-error">{error}</p>
              )}

              <div className="calendar-modal-actions">
                <button
                  className="calendar-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  className="calendar-submit-btn"
                  onClick={saveTask}
                >
                  {editingTask ? "Save Changes" : "Add Task"}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Calendar;

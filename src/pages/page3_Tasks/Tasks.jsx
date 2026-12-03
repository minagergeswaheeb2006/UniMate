
import { useState } from "react";
import "./Tasks.css";

function Tasks() {



  const Courses = [
    {
      id: 1,
      course_name: "Operating Systems",
      progress: 55,
      instructor: "Ahmed Salah",
      tasks: [
        { id: 1, task_name: "Assignment 1", task_grades: 15, completed: true },
        { id: 2, task_name: "Quiz 1", task_grades: 10, completed: false },
        { id: 3, task_name: "Midterm", task_grades: 30, completed: true },
      ]
    },

    {
      id: 2,
      course_name: "Statistical Inference",
      progress: 40,
      instructor: "Mahmoud Monir",
      tasks: [
        { id: 1, task_name: "Quiz 1", task_grades: 10, completed: true },
        { id: 2, task_name: "Assignment 1", task_grades: 15, completed: false },
        { id: 3, task_name: "Midterm", task_grades: 15, completed: true },
      ]
    },

    {
      id: 3,
      course_name: "Data Mining",
      progress: 80,
      instructor: "Hanan Hindy",
      tasks: [
        { id: 1, task_name: "Assignment 1", task_grades: 20, completed: true },
        { id: 2, task_name: "Quiz 1", task_grades: 30, completed: true },
        { id: 3, task_name: "Project", task_grades: 30, completed: true },
      ]
    }
  ];
  // ============ States ============
  const [showaddtask, setshowaddtask] = useState(0);
  const [course, setCourses] = useState([...Courses])
  const [new_task_name, set_new_task_name] = useState("");
  const [new_task_mark, set_new_task_mark] = useState("");
  const [error, setError] = useState("");

  // ============functions=============
  const add_task = () => {

    const selectedcourse = course.find(
      (item) => item.id === showaddtask
    );

    const mark = Number(new_task_mark);

    if (
      !selectedcourse ||
      !Number.isFinite(mark) ||
      mark <= 0 ||
      !Number.isInteger(mark)
    ) {
      setError("Please enter a valid mark greater than 0!");
      return;
    }

    const selectedcoursetotalgrades = selectedcourse.tasks.reduce(
      (total, task) => total + task.task_grades,
      0
    );

    if (selectedcoursetotalgrades + mark > 100) {
      setError("Total assessment marks cannot exceed 100!");
      return;
    }

    const newTask = {
      id: Date.now(),
      task_name: new_task_name.trim(),
      task_grades: mark,
      completed: false
    };

    setCourses(
      course.map((item) =>
        item.id === showaddtask
          ? { ...item, tasks: [...item.tasks, newTask] }
          : item
      )
    );

    set_new_task_name("");
    set_new_task_mark("");
    setError("");
    setshowaddtask(0);
  };
  const toggleTask = (course_id, task_id) => {
    setCourses(course.map((s_course) => {
      if (s_course.id === course_id) {
        const updatedTasks = s_course.tasks.map((s_task) =>
          s_task.id === task_id
            ? { ...s_task, completed: !s_task.completed }
            : s_task
        );
        const newProgress = updatedTasks.reduce(
          (total, task) => task.completed ? total + task.task_grades : total, 0);

        return { ...s_course, tasks: updatedTasks, progress: newProgress };
      }
      return s_course;
    }));
  };
  const deletetask = (cid, tid) => {
    setCourses(course.map((currentCourse) => {

      if (currentCourse.id === cid) {

        const updatedTasks = currentCourse.tasks.filter(
          (task) => task.id !== tid
        );

        const newProgress = updatedTasks.reduce(
          (total, task) =>
            task.completed ? total + task.task_grades : total,
          0
        );

        return {
          ...currentCourse,
          tasks: updatedTasks,
          progress: newProgress
        };
      }

      return currentCourse;
    }));
  };

  return (
    <div className="tasks-page">

      {/* Page Header */}
      <div className="tasks-header">
        <div>
          <p className="breadcrumb">Dashboard / Tasks</p>
          <h2>Course Assessments</h2>
          <p className="page-description">
            Manage your assessments and track your course progress
          </p>
        </div>
      </div>

      {/* Courses Assessments */}
      <div className="tasks-courses">
        {course.map((course) => (
          <div key={course.id} className="tasks-course-card">

            <div className="tasks-course-header">
              <div>
                <h3>{course.course_name}</h3>
                <p>Dr. {course.instructor}</p>
              </div>

              <span className="tasks-course-progress">{course.progress}%</span>
            </div>

            <div className="tasks-progress-track">
              <div
                className="tasks-progress-fill"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>

            <div className="assessments-heading">
              <h4>Assessments</h4>
              <span>{course.tasks.length} Assessments</span>
            </div>

            <div className="assessments-list">
              {course.tasks.map((task) => (
                <div key={task.id} className="assessment-item">
                  <div className="assessment-info">
                    <input type="checkbox" checked={task.completed} onChange={() => toggleTask(course.id, task.id)} />
                    <span>{task.task_name}</span>
                  </div>
                  <span className="assessment-marks">{task.task_grades} Marks</span>
                  <button
                    className="delete-assessment-btn"
                    onClick={() => deletetask(course.id, task.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
            {/* Add Assessment Modal */}
            {showaddtask === course.id &&
              <div className="modal-overlay">

                <div className="assessment-modal">

                  <div className="modal-header">
                    <div>
                      <h3>Add New Assessment</h3>
                      <p>Enter the assessment information below</p>
                    </div>

                    <button className="modal-close" onClick={() => (setshowaddtask(0), set_new_task_name(""), set_new_task_mark(""), setError(""))}>
                      ×
                    </button>
                  </div>

                  <div className="modal-form">

                    <label>Assessment Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Quiz 1"
                      value={new_task_name}
                      onChange={(e) => set_new_task_name(e.target.value)}
                    />

                    <label>Total Marks</label>
                    <input
                      type="number"
                      placeholder="Enter marks (e.g. 15)"
                      min="1"
                      max="100"
                      value={new_task_mark}
                      onChange={(e) => set_new_task_mark(e.target.value)}
                    />
                    {error && <p className="task-error">{error}</p>}
                    <div className="modal-actions">

                      <button className="cancel-btn" onClick={() => (setshowaddtask(0), set_new_task_name(""), set_new_task_mark(""), setError(""))}>
                        Cancel
                      </button>

                      <button className="submit-course-btn"
                        onClick={() => {
                          if (new_task_name.trim() === "" || new_task_mark === "") {
                            setError("Please fill in all fields!");
                            return;
                          }
                          add_task();
                        }}>
                        Add Assessment
                      </button>

                    </div>

                  </div>

                </div>

              </div>}

            <button className="add-assessment-btn" onClick={() => setshowaddtask(course.id)}>
              + Add Assessment
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Tasks;

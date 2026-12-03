
import { useState } from "react";
import "./MyCourses.css";

function MyCourses() {



  const Courses = [
    { id: 1, course_name: "Operating Systems", progress: 55, instructor: "Ahmed Salah", tasks: 4 },
    { id: 2, course_name: "Statistical infirince", progress: 40, instructor: "Mahmoud monir", tasks: 5 },
    { id: 3, course_name: "Data mining", progress: 80, instructor: "hanan hindy", tasks: 6 }
  ]

  // -------  useSTATSES  ------
  const [courses, setCourses] = useState(Courses)
  const [showForm, setshowForm] = useState(false)
  const [formdata, setformdata] = useState({ course_name: "", instructor: "" })
  const [error, setError] = useState("");

  // for course edit mood
  const [showEditModal, setshowEditModal] = useState(false)
  const [editpart, seteditpart] = useState("")
  const [selectedCourse, setselectedCourse] = useState()
  const [newValue, setNewValue] = useState("");


  // -------  FUNCTIONS  ------

  const addcourse = (course_name, instructor) => {
    setCourses([...courses, { course_name: course_name, instructor: instructor, id: Date.now(), progress: 0, tasks: 0 }])
  }

  const deletecourse = (id) => {
    setCourses(courses.filter((course) => {
      return id != course.id
    }))
  }

  const openEditModal = (course_to_edit) => {
    setselectedCourse(course_to_edit)
    setshowEditModal(true)
  }

  const savechanges = (newValue, editpart) => {
    setCourses(courses.map((course) => {
      if (course.id === selectedCourse.id) {
        return { ...course, [editpart]: newValue }
      }
      return course
    }))
  }

  return (
    <div className="mycourses-page">

      {/* Page Header */}
      <div className="mycourses-header">
        <div>
          <p className="breadcrumb">Dashboard / My Courses</p>
          <h2>My Courses</h2>
          <p className="page-description">
            Manage and track all your university courses
          </p>
        </div>

        <button className="add-course-btn" onClick={() => setshowForm(!showForm)}>
          + Add Course
        </button>
      </div>
      {showForm && (
        <div className="modal-overlay" onClick={() => setshowForm(false)}>

          <div className="course-modal" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <div>
                <h3>Add New Course</h3>
                <p>Enter your course information below</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setshowForm(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-form">

              <label>Course Name</label>
              <input
                type="text"
                placeholder="Enter course name"
                value={formdata.course_name}
                onChange={(e) => setformdata({ ...formdata, course_name: e.target.value })}
              />

              <label>Instructor Name</label>
              <input
                type="text"
                placeholder="Enter instructor name"
                value={formdata.instructor}
                onChange={(e) => setformdata({ ...formdata, instructor: e.target.value })}
              />

              <div className="modal-actions">
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setshowForm(false);
                    setformdata("", "");
                  }
                  }
                >
                  Cancel
                </button>

                <button
                  className="submit-course-btn"
                  onClick={() => {
                    if (formdata.course_name.trim() === "" || formdata.instructor.trim() === "") { setError("Please fill in all fields") }
                    else {
                      addcourse(formdata.course_name, formdata.instructor);
                      setformdata("", "");
                      setshowForm(false);
                    }
                  }}>
                  Add Course</button>
              </div>
              {error && <p className="error-message">{error}</p>}
            </div>
          </div>
        </div>
      )}
      {/* Courses Statistics */}
      <div className="courses-stats">

        <div className="course-stat-card">
          <div className="course-stat-icon blue">📚</div>
          <div>
            <p>Total Courses</p>
            <h3>{Courses.length}</h3>
          </div>
        </div>

        <div className="course-stat-card">
          <div className="course-stat-icon green">✓</div>
          <div>
            <p>Completed</p>
            <h3>{courses.filter((course) => { return course.progress === 100 }).length}</h3>
          </div>
        </div>

        <div className="course-stat-card">
          <div className="course-stat-icon orange">⏳</div>
          <div>
            <p>In Progress</p>
            <h3>{courses.filter((course) => { return course.progress != 100 }).length}</h3>
          </div>
        </div>

      </div>

      {/* Courses Section */}
      <div className="mycourses-section">

        <div className="mycourses-section-heading">
          <div>
            <h3>All Courses</h3>
            <p>Your current semester courses</p>
          </div>

          <select className="courses-filter" defaultValue="all">
            <option value="all">All Courses</option>
            <option value="progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Courses Grid */}
        <div className="mycourses-grid">

          {/* Course Card 3 */}
          {courses.map((course) => (
            <div key={course.id} className="mycourse-card">
              <div className="mycourse-card-top">
                <div className="mycourse-icon orange">⏳</div>
                <span className={`course-status ${course.progress === 100 ? "completed" : "in-progress"}`}>
                  {course.progress === 100 ? "completed" : "In Progress"}

                </span>
              </div>

              <div className="mycourse-info">
                <h3>{course.course_name}</h3>
                <p>DR.{course.instructor}</p>
              </div>

              <div className="mycourse-progress">
                <div className="mycourse-progress-heading">
                  <span>Course Progress</span>
                  <span>{course.progress}%</span>
                </div>

                <div className="mycourse-progress-track">
                  <div
                    className="mycourse-progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              <button className="delete-course-btn" onClick={() => deletecourse(course.id)}>delete course</button>
              <button className="delete-course-btn"
                onClick={() => (openEditModal(course))}
              >Edit</button>

              <div className="mycourse-card-footer">
                <span>📋 {course.tasks}</span>
                <button>View Details</button>
              </div>
            </div>
          ))
          }


        </div>
        {showEditModal && (
          <div
            className="modal-overlay"
            onClick={() => (setshowEditModal(false), seteditpart(""))}
          >
            <div
              className="course-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <h3>Edit Course</h3>
                  <p>Choose what you want to update</p>
                </div>

                <button
                  className="modal-close"
                  onClick={() => (setshowEditModal(false), seteditpart("") ,setNewValue(""))}
                >
                  ×
                </button>
              </div>

              <div className="modal-form">
                <label>What do you want to edit?</label>

                <select
                  value={editpart}
                  onChange={(e) => (seteditpart(e.target.value),setNewValue(""))

                  }
                >
                  <option value="">Select a field</option>
                  <option value="course_name">Course Name</option>
                  <option value="instructor">Instructor</option>
                  <option value="progress">Progress</option>
                </select>

                {editpart === "course_name" && (
                  <div>
                    <label>New Course Name</label>
                    <input
                      type="text"
                      placeholder="Enter new course name"
                      value={newValue}
                      onChange={(e) => setNewValue(e.target.value)}
                    />

                  </div>
                )}

                {editpart === "instructor" && (
                  <div>
                    <label>New Instructor</label>
                    <input
                      type="text"
                      placeholder="Enter new instructor name"
                      value={newValue}
                      onChange={(e) => setNewValue(e.target.value)}
                    />
                  </div>
                )}

                {editpart === "progress" && (
                  <div>
                    <label>New Progress</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0 - 100"
                      value={newValue}
                      onChange={(e) => (setNewValue(e.target.value))}
                    />
                  </div>
                )}

                <div className="modal-actions">
                  <button
                    className="cancel-btn"
                    onClick={() => (setshowEditModal(false), seteditpart("") , setNewValue(""))}
                  >
                    Cancel
                  </button>

                  <button className="submit-course-btn"
                    onClick={() => { savechanges(newValue, editpart), setshowEditModal(false), seteditpart("") , setNewValue("") }}
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

export default MyCourses;

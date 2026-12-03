
import "./Dashboard.css";
import { requestFormReset } from "react-dom";

function Dashboard() {



  const Courses = [
    { id: 1, name: "Operating Systems", instructor: "DR.AHMED SALAH", progress: 55 },
    { id: 2, name: "Database", instructor: "DR.Mohamed SALAH", progress: 100 },
    { id: 3, name: "Data Structures", instructor: "DR.Sara SALAH", progress: 75 }
  ]

  const tasks = [
    { id: 2, courseId: 1, title: "assognment", completed: false, dueDate: "2026-11-16" },
    { id: 4, courseId: 1, title: "project", completed: false, dueDate: "2026-11-18" },
    { id: 1, courseId: 2, title: "codiny", completed: true, dueDate: "2026-11-17" },
    { id: 3, courseId: 3, title: "workout", completed: false, dueDate: "2026-11-16" }
  ]


  const findcourse = (task) => {
    return Courses.find((course) => {
      return course.id === task.courseId
    })
  }

  const today = new Date();
  let today_date = String(today.getFullYear()) + "-" + String((today.getMonth() + 1)).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0")



  const task_done_percentage = () => {

    if (tasks.length === 0)
      return 0
    let tasks_done = tasks.filter((task) = (
      task.completed === true
    ))
    return (tasks_done.length / tasks.length) * 100
  }





  return (
    <div >

      {/* Main Content */}
      <div className="dashboard-page">

        <header className="topbar">
          <div>
            <p className="breadcrumb">Pages / Dashboard</p>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-actions">
            <button className="language-btn">EN / AR</button>
            <button className="notification-btn">🔔</button>
          </div>
        </header>

        {/* Welcome */}
        <section className="welcome-section">
          <div>
            <p className="welcome-date">MONDAY, NOVEMBER 16</p>
            <h1>Welcome back, Mina! 👋</h1>
            <p>Let's make today productive. Here's your academic overview.</p>
          </div>
          <div className="welcome-icon">🎓</div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">📚</div>
            <p>My Courses</p>
            <h2>{Courses.length}</h2>
            <span>Enrolled courses</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">📝</div>
            <p>Pending Tasks</p>
            <h2>{tasks.filter((task) => { return task.completed === false }).length}</h2>
            <span>Tasks to complete</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">📅</div>
            <p>Upcoming Exams</p>
            <h2>0</h2>
            <span>Exams coming soon</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">⏱</div>
            <p>Study Hours</p>
            <h2>0</h2>
            <span>Hours this week</span>
          </div>

        </section>

        {/* Content Grid */}
        <section className="dashboard-content">

          {/* Today's Tasks */}
          <div className="content-card tasks-card">
            <div className="section-heading">
              <div>
                <h3>Today's Tasks</h3>
                <p>Keep track of your daily work</p>
              </div>
              <a href="#">View all</a>
            </div>


            <div className="tasks-list">
              <span>📋</span>
              <div className="empty-state">
                {tasks.filter((task) => task.completed === false && task.dueDate === today_date).map((task) => {
                  const currentCourse = findcourse(task);
                  return (
                    <div className="task-item" key={task.id}>
                      <div className="task-info">
                        <h4>{task.title}</h4>
                        <p>{currentCourse.name}</p>
                        <span>{currentCourse.instructor}</span>
                      </div>

                      <div className="task-meta">
                        <span className="task-date">{task.dueDate}</span>
                        <span className="task-status">Pending</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>



          {/* Upcoming Deadlines */}
          <div className="content-card deadlines-card">
            <div className="section-heading">
              <div>
                <h3>Upcoming Deadlines</h3>

                {tasks.filter((task) => task.completed === false).sort((a, b) => {
                  if (a.dueDate < b.dueDate) {
                    return -1;
                  } else if (a.dueDate > b.dueDate) {
                    return 1;
                  } else {
                    return 0;
                  }
                }).map((task) => {
                  return <div className="deadline-item" key={task.id}>
                    <div className="deadline-info">
                      <p className="deadline-title">{task.title}</p>
                      <p className="deadline-course">{task.courseId}</p>
                    </div>

                    <div className="deadline-meta">
                      <p className="deadline-date">{task.dueDate}</p>
                    </div>
                  </div>
                })}
              </div>

              <a href="#">View all</a>
            </div>
          </div>

          {/* My Courses */}
          <div className="content-card courses-card">
            <div className="section-heading">
              <div>
                <h3>My Courses</h3>
                <p>Your learning progress</p>
              </div>
              <a href="#">View all</a>
            </div>

            <div className="courses-list">
              <span>📚</span>
              <div className="empty-state">
                {Courses.map((course) => {
                  return (
                    <div className="course-item" key={course.id}>
                      <div className="course-info">
                        <h4>{course.name}</h4>
                        <p>{course.instructor}</p>
                      </div>

                      <div className="course-progress">
                        <div className="progress-heading">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>

                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Study Overview */}
          <div className="content-card study-card">
            <div className="section-heading">
              <div>
                <h3>Study Overview</h3>
                <p>Your weekly study activity</p>
              </div>
            </div>

            <div className="empty-state">
              <span>📊</span>
              <h4>No study data yet</h4>
              <p>Start a study session to see your activity.</p>
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}

export default Dashboard;

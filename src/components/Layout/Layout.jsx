import Sidebar from "../comp1_Sidebar/Sidebar";
import "./Layout.css";
import { Outlet } from "react-router-dom";
function Layout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Outlet/>
      </main>
    </div>
  );
}

export default Layout;
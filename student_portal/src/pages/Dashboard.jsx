import { Link, Outlet } from "react-router-dom";

function Dashboard(){
  return (
    <>
      <h1>Student Dashboard</h1>

      <nav>
        <Link to="profile">Profile</Link> |{" "}
        <Link to="mycourses">My Courses</Link>
      </nav>

      <Outlet />
    </>
  );
}

export default Dashboard;
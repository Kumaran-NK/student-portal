import { Link, Outlet } from "react-router-dom";

function Admin(){
  return (
    <>
      <h1>Admin Panel</h1>

      <Link to="addcourse">Add Course</Link>

      <Outlet />
    </>
  );
}

export default Admin;
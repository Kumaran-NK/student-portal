import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Loginpage from "./pages/Loginpage";
import Coursepage from "./pages/Coursepage";
import CourseDetails from "./pages/Courses";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import MyCourses from "./pages/Mycourses";

import Admin from "./pages/Admin";
import AddCourse from "./pages/AddCourse";

import ProtectedRoute from "./pages/ProtectedRoute";
import NotFound from "./pages/NotFound";

function App() {

  const [role, setRole] = useState("");

  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/course">Courses</Link> |{" "}
        <Link to="/login">Login</Link>
      </nav>

      <Routes>

        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/course" element={<Coursepage />} />
        <Route path="/courses/:id" element={<CourseDetails />} />

        <Route path="/login" element={<Loginpage setUserRole={setRole} />} />

        {/* Student Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role={role} allowedRole="student">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="profile" element={<Profile />} />
          <Route path="mycourses" element={<MyCourses />} />
        </Route>

        {/* Admin Protected */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role={role} allowedRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        >
          <Route path="addcourse" element={<AddCourse />} />
        </Route>

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
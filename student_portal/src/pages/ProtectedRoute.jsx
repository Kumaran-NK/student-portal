import { Navigate } from "react-router-dom";

function ProtectedRoute({ role, allowedRole, children }) {

  if (!role) {
    return <Navigate to="/login" />;
  }

  if (role !== allowedRole) {
    return <h1>Unauthorized Access</h1>;
  }

  return children;
}

export default ProtectedRoute;
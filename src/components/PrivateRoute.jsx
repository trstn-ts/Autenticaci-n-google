import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const estaAute = useSelector((s) => s.auth.estaAutenticado);

  if (!estaAute) return <Navigate to="/restricted" replace />;

  return children;
}

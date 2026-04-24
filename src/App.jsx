import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  replace,
  useLocation,
} from "react-router-dom";
import axios from "axios";
import { Toaster } from "react-hot-toast";

// Import your components (Make sure these files exist!)
import Login from "./components/Login";
import Signup from "./components/Signup";
import Pastes from "./components/Pastes";
import CreatePaste from "./components/CreatePaste";
import ViewPaste from "./components/ViewPaste";
import EditPaste from "./components/EditPaste";

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const verifyUser = async () => {
      try {
        await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/user/check-auth`, { 
          withCredentials: true,
        });
        setIsAuth(true); // Fresh cookie found!
      } catch (error) {
        console.log(error);
        setIsAuth(false); // No cookie found
      }
    };

    verifyUser();
  }, []); // Only runs when this specific wrapper mounts

  // Wait for the backend to answer
  if (isAuth === null) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex justify-center items-center">
        Checking security...
      </div>
    );
  }

  // Let them in, or kick them out
  return isAuth ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} replace />
  );
};
// --- MAIN APP ROUTING ---
export default function App() {
  return (
    <div>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Navigate to="/pastes" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private Route */}
        <Route
          path="/pastes"
          element={
            <ProtectedRoute>
              <Pastes />
            </ProtectedRoute>
          }
        />
        <Route path="/paste/:id" element={<ViewPaste />} />
        <Route
          path="/paste/create"
          element={
            <ProtectedRoute>
              <CreatePaste />
            </ProtectedRoute>
          }
        />

        <Route
          path="/paste/edit/:id"
          element={
            <ProtectedRoute>
              <EditPaste />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Toaster />
    </div>
  );
}

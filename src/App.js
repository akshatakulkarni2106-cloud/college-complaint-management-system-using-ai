import { useState } from "react";
import LandingPage from "./components/landing/LandingPage";
import Login from "./components/auth/Login";
import StudentDashboard from "./components/student/StudentDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import "./App.css";

function App() {
  // "landing" → "login" → "student" / "admin"
  const [page, setPage] = useState("landing");

  const handleLogout = () => {
    localStorage.removeItem("user");
    setPage("landing");
  };

  const handleSetRole = (role) => {
    setPage(role); // role is "student" or "admin"
  };

  return (
    <div className="main-app">
      {page === "landing" && (
        <LandingPage
          goLogin={() => setPage("login")}
          goSignup={() => setPage("login")} // Login.jsx handles signup toggle internally
        />
      )}
      {page === "login" && (
        <Login setRole={handleSetRole} />
      )}
      {page === "student" && <StudentDashboard logout={handleLogout} />}
      {page === "admin"   && <AdminDashboard   logout={handleLogout} />}
    </div>
  );
}

export default App;

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { UserProvider } from "./Context/UserContext";
import LogInPage from "./pages/LogInPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import NavBar from "./components/NavBar";

function App() {
  return (
    <UserProvider>
      <NavBar/>
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<LogInPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
          </Routes>
        </div>
    </UserProvider>
  );
}

export default App;

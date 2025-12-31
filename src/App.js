import { Routes, Route } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import DashboardPage from "./Pages/DashboardPage";
import UserPage from "./Pages/UserPage"
import ProjectPage from "./Pages/Projects/ProjectsPage"
import EmployeesPage from "./Pages/EmployeesPage"
import PrivateRoute from "./routes/PrivateRoute";
import AppLayout from "./layout/AppLayout";
import ThemeToggle from "./Component/ThemeToggle";
import ProjectsPage from "./Pages/Projects/ProjectsPage";
import ProjectDetails from "./Pages/Projects/ProjectDetails";
function App() {
  return (
    <>
     <Routes>
      {/* Public route */}
      <Route path="/" element={<LoginPage />} />

      {/* Protected routes */}
      <Route
        element={
          <PrivateRoute>
            <AppLayout />
          </PrivateRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/ProjectPage" element={<ProjectPage />} />
        <Route path="/UserPage" element={<UserPage />} />
        <Route path="/EmployeesPage" element={<EmployeesPage />} />
         <Route path="/projects" element={<ProjectPage />} />
  <Route path="/projects/:slug" element={<ProjectDetails />} />

      </Route>
    </Routes>
    <ThemeToggle/>
</>
   
  );
}

export default App;

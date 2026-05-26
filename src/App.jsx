
// admin@portfolio.fr
// AdminNashi

// App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; 

import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import LoginPage from './pages/LoginPage';

import AdminPage from './pages/admin/AdminPage';
import MessagePage from './pages/admin/MessagePage';
import ProjectsAdminPage from './pages/admin/ProjectAdminPage';
import CreateProjectPage from './pages/admin/CreateProjectPage';
import EditProjectPage from './pages/admin/EditProjectPage';

import Navbar from './components/Navbar';
import { useAuth } from './context/AuthProvider';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <>
      <Navbar />

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#fff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
          },
          success: {
            style: {
              border: "1px solid #86efac",
            },
          },
          error: {
            style: {
              border: "1px solid #fca5a5",
            },
          },
        }}
      />

      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/message"
          element={
            <PrivateRoute>
              <MessagePage />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/projects"
          element={
            <PrivateRoute>
              <ProjectsAdminPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/projects/new"
          element={
            <PrivateRoute>
              <CreateProjectPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/projects/:id/edit"
          element={
            <PrivateRoute>
              <EditProjectPage />
            </PrivateRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;
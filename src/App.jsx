import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Teacher pages
import Login from "./pages/teacher/Login";
import Register from "./pages/teacher/Register";
import Dashboard from "./pages/teacher/Dashboard";
import CreateExam from "./pages/teacher/CreateExam";
import ExamDetails from "./pages/teacher/ExamDetails";

// Student pages
import ExamAccess from "./pages/student/ExamAccess";
import CompatibilityChecks from "./pages/student/CompatibilityChecks";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/exam/:examLink" element={<ExamAccess />} />
          <Route
            path="/exam/:examLink/compatibility"
            element={<CompatibilityChecks />}
          />

          {/* Protected teacher routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exams/create"
            element={
              <ProtectedRoute>
                <CreateExam />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exams/:examId"
            element={
              <ProtectedRoute>
                <ExamDetails />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

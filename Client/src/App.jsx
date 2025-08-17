import LoginPage from './Pages/LoginPage';
import HomePage from './Pages/HomePage';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './Store/authStore.js';
import { Loader } from "lucide-react";
import { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    // Redirect logic after auth check is complete
    if (!isCheckingAuth) {
      if (authUser && window.location.pathname === '/login') {
        navigate('/');
      } else if (!authUser && window.location.pathname !== '/login') {
        navigate('/login');
      }
    }
  }, [authUser, isCheckingAuth, navigate]);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <Routes>
        <Route 
          path="/" 
          element={authUser ? <HomePage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/login" 
          element={!authUser ? <LoginPage /> : <Navigate to="/" />} 
        />
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;

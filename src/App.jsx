import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./components/NavBar.jsx";

import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

import CoursePage from "./pages/CoursePage.jsx";
import A2Preview from "./pages/A2Preview.jsx";
import B1Preview from "./pages/B1Preview.jsx";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <>
      {/* NAVBAR VISAS PÅ ALLA SIDOR */}
      <NavBar currentUser={currentUser} onLogout={handleLogout} />

      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Gratis förhandsvisning */}
        <Route path="/preview/a2" element={<A2Preview />} />
        <Route path="/preview/b1" element={<B1Preview />} />

        {/* ================= AUTH ================= */}
        <Route
          path="/login"
          element={<LoginPage onLogin={handleLogin} />}
        />

        <Route
          path="/register"
          element={<RegisterPage onLogin={handleLogin} />}
        />

        {/* ================= SKYDDADE KURSER ================= */}
        <Route
          path="/course/a2"
          element={
            currentUser ? (
              <CoursePage level="A2" currentUser={currentUser} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/course/b1"
          element={
            currentUser ? (
              <CoursePage level="B1" currentUser={currentUser} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;

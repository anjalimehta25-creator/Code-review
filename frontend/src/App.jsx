import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SubmitCode from "./pages/SubmitCode";
import ExploreCodes from "./pages/ExploreCodes";
import CodeDetails from "./pages/CodeDetails";
import MySubmissions from "./pages/MySubmissions";
import MyReviews from "./pages/MyReviews";

import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "https://code-review-1-6vna.onrender.com";
function Layout({ children, user, onLogout }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />

      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          {children}
        </main>
      </div>
    </>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [codes, setCodes] = useState([
    {
      id: 1,
      title: "Calculator App",
      author: "Anjali",
      language: "JavaScript",
      description: "Simple calculator project.",
      code: "function add(a, b) {\n return a + b;\n}"
    },
    {
      id: 2,
      title: "Todo App",
      author: "Prachi",
      language: "React",
      description: "Simple todo application.",
      code: "function Todo() {\n return <h1>My Todo</h1>;\n}"
    }
  ]);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      codeId: 2,
      title: "Todo App",
      author: "Prachi",
      reviewer: "Anjali",
      feedback: "Good work. Try improving variable names."
    }
  ]);

  async function registerUser(newUser) {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;
  }

  async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    if (!data.token || !data.user) {
      throw new Error("Token or user details missing from backend response");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);

    return data;
  }

  async function logoutUser() {
    const token = localStorage.getItem("token");

    try {
      if (token) {
        await fetch(`${API_URL}/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    }
  }

  function addCode(newCode) {
    setCodes((previousCodes) => [
      ...previousCodes,
      {
        ...newCode,
        id: Date.now(),
        author: user?.name || "Unknown"
      }
    ]);
  }

  function addReview(code, feedback) {
    setReviews((previousReviews) => [
      ...previousReviews,
      {
        id: Date.now(),
        codeId: code.id || code._id,
        title: code.title,
        author: code.author,
        reviewer: user?.name || "Unknown",
        feedback
      }
    ]);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={loginUser} />
            )
          }
        />

        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Register onRegister={registerUser} />
            )
          }
        />

        <Route
          path="/"
          element={
            <Layout user={user} onLogout={logoutUser}>
              <Dashboard
                codes={codes}
                user={user}
                reviews={reviews}
              />
            </Layout>
          }
        />

        <Route
          path="/submit"
          element={
            <Layout user={user} onLogout={logoutUser}>
              <SubmitCode onSubmit={addCode} />
            </Layout>
          }
        />

        <Route
          path="/explore"
          element={
            <Layout user={user} onLogout={logoutUser}>
              <ExploreCodes codes={codes} />
            </Layout>
          }
        />

        <Route
          path="/code/:id"
          element={
            <Layout user={user} onLogout={logoutUser}>
              <CodeDetails
                codes={codes}
                onReview={addReview}
              />
            </Layout>
          }
        />

        <Route
          path="/my-submissions"
          element={
            <Layout user={user} onLogout={logoutUser}>
              <MySubmissions
                codes={codes}
                user={user}
              />
            </Layout>
          }
        />

        <Route
          path="/my-reviews"
          element={
            <Layout user={user} onLogout={logoutUser}>
              <MyReviews
                reviews={reviews}
                user={user}
              />
            </Layout>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

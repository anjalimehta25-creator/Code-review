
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

function App() {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);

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

  function registerUser(newUser) {
    setUsers([...users, newUser]);
  }

  function loginUser(email, password) {
    const found = users.find(
      (item) => item.email === email && item.password === password
    );

    if (found) {
      setUser(found);
      return true;
    }

    return false;
  }

  function logoutUser() {
    setUser(null);
  }

  function addCode(newCode) {
    setCodes([...codes, {
      ...newCode,
      id: Date.now(),
      author: user.name
    }]);
  }

  function addReview(code, feedback) {
    setReviews([
      ...reviews,
      {
        id: Date.now(),
        codeId: code.id,
        title: code.title,
        author: code.author,
        reviewer: user.name,
        feedback
      }
    ]);
  }

  function Layout({ children }) {
    if (!user) return <Navigate to="/login" />;

    return (
      <>
        <Navbar user={user} onLogout={logoutUser} />
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">{children}</main>
        </div>
      </>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            user ? <Navigate to="/" /> :
            <Login onLogin={loginUser} />
          }
        />

        <Route
          path="/register"
          element={
            user ? <Navigate to="/" /> :
            <Register onRegister={registerUser} />
          }
        />

        <Route path="/" element={
          <Layout>
            <Dashboard codes={codes} user={user} reviews={reviews} />
          </Layout>
        } />

        <Route path="/submit" element={
          <Layout><SubmitCode onSubmit={addCode} /></Layout>
        } />

        <Route path="/explore" element={
          <Layout><ExploreCodes codes={codes} /></Layout>
        } />

        <Route path="/code/:id" element={
          <Layout>
            <CodeDetails codes={codes} onReview={addReview} />
          </Layout>
        } />

        <Route path="/my-submissions" element={
          <Layout>
            <MySubmissions codes={codes} user={user} />
          </Layout>
        } />

        <Route path="/my-reviews" element={
          <Layout>
            <MyReviews reviews={reviews} user={user} />
          </Layout>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

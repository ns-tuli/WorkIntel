//App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import Jobs from "./pages/Jobs/Jobs";
import "./App.css";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<div>Dashboard Coming Soon</div>} />
          <Route path="/projects" element={<Jobs />} />
          <Route path="/messages" element={<div>Messages Coming Soon</div>} />
          <Route path="/analytics" element={<div>Analytics Coming Soon</div>} />
          <Route path="/settings" element={<div>Settings Coming Soon</div>} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;

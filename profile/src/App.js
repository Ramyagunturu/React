import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Profile from "./components/Profile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Profile" />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;

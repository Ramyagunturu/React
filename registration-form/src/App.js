import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProfileForm from "./components/ProfileForm";
import PersonalInformation from "./components/PersonalInformation";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/registration-form" />} />
      <Route path="/registration-form" element={<ProfileForm />} />
      <Route path="/profile" element={<PersonalInformation />} />
    </Routes>
  );
}

export default App;

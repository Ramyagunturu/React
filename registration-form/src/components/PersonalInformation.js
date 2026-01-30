import React from "react";
import { useLocation, Navigate } from "react-router-dom";

const PersonalInformation = () => {
  const location = useLocation();
  const data = location.state;

  if (!data) {
    return <Navigate to="/registration-form" />;
  }

  return (
    <div className="container">
      <h2>Profile Information</h2>

      <div className="details-box">
        <p><b>Name :</b> {data.name}</p>
        <p><b>Phone :</b> {data.phone}</p>
        <p><b>Birthday :</b> {data.birthday}</p>
        <p><b>Address :</b> {data.address}</p>
        <p><b>ID :</b> {data.id}</p>
        <p><b>Email :</b> {data.email}</p>
        <p><b>Gender :</b> {data.gender}</p>
      </div>
    </div>
  );
};

export default PersonalInformation;
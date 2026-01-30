import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const ProfileForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    birthday: "",
    address: "",
    id: "",
    email: "",
    gender: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/profile", {
      state: formData,
    });
  };

  return (
    <div className="container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <label>Name</label>
          <input name="name" onChange={handleChange} required />
        </div>

        <div className="row">
          <label>Phone</label>
          <input name="phone" onChange={handleChange} required />
        </div>

        <div className="row">
          <label>Birthday</label>
          <input type="date" name="birthday" onChange={handleChange} />
        </div>

        <div className="row">
          <label>Address</label>
          <input name="address" onChange={handleChange} />
        </div>

        <div className="row">
          <label>ID</label>
          <input name="id" onChange={handleChange} />
        </div>

        <div className="row">
          <label>Email</label>
          <input name="email" onChange={handleChange} />
        </div>

        <div className="row">
          <label>Gender</label>
          <div className="gender">
            <label>
              <input type="radio" name="gender" value="Male" onChange={handleChange} />
              Male
            </label>
            <label>
              <input type="radio" name="gender" value="Female" onChange={handleChange} />
              Female
            </label>
          </div>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ProfileForm;

import React, { useState } from "react";
import "../App.css";

function Profile() {
  const [profile] = useState({
    firstName: "Gunturu",
    lastName: "Ramyasri",
    email: "ramyagunturu0709@gmail.com",
    phone: "9876543210",
    dob: "07-09-2003",
    gender: "Female",
    location: "Guntur",
  });

  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];

  const FileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);

    const invalidFiles = selectedFiles.filter(
      (file) => !allowedTypes.includes(file.type)
    );

    if (invalidFiles.length > 0) {
      setError("Only JPG, PNG, and PDF files are allowed.");
      setFiles([]);
      return;
    }

    setError("");
    setFiles(selectedFiles);
  };

  const handleUpload = () => {
    if (files.length === 0) {
      setError("Please select at least one.");
      return;
    }

    alert("Files uploaded successfully!");
    console.log("Files to upload:", files);

  };

  return (
    <div className="page">
      <main className="main">
        <h2>PERSONAL INFORMATION</h2>
        <div className="content">
          <div className="profile">
            <input
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={FileUpload}
            />
            {error && <p style={{ color: "red" }}>{error}</p>}

            {/* {files.length > 0 && (
              <div style={{ marginTop: "10px" }}>
                <h5>Selected Files:</h5>
                <ul>
                  {files.map((file, index) => (
                    <li key={index}>
                      {file.name} ({(file.size / 1024).toFixed(2)} KB)
                    </li>
                  ))}
                </ul>
              </div>
            )} */}
            <button onClick={handleUpload}>Upload</button>
            <h3>
              {profile.firstName} {profile.lastName}
            </h3>
            <p className="location">📍{profile.location}</p>
            <p className="about">
              I'm a Quick Learner with strong interest in developing my skills
              and building my career.
            </p>
          </div>
          <div className="details">
            <div className="grid">
              <Info label="First Name" value={profile.firstName} />
              <Info label="Last Name" value={profile.lastName} />
              <Info label="E-mail" value={profile.email} />
              <Info label="Phone" value={profile.phone} />
              <Info label="Date-Of-Birth" value={profile.dob} />
              <Info label="Gender" value={profile.gender} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="info">
      <strong>{label}</strong>
      <span>{value}</span>
    </div>
  );
}

export default Profile;

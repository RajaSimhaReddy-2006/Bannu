import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ age: "", weight: "", height: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/food");
  };

  return (
    <div className="container mt-4">
      <h2>User Profile</h2>

      <input className="form-control mb-2"
        name="age" placeholder="Age" onChange={handleChange} />

      <input className="form-control mb-2"
        name="weight" placeholder="Weight (kg)" onChange={handleChange} />

      <input className="form-control mb-2"
        name="height" placeholder="Height (cm)" onChange={handleChange} />

      <button className="btn btn-success" onClick={handleSubmit}>
        Next
      </button>
    </div>
  );
}

export default Profile;
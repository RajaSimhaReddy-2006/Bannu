import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Food() {
  const navigate = useNavigate();
  const [food, setFood] = useState({ rice: "", egg: "" });

  const handleChange = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    localStorage.setItem("food", JSON.stringify(food));
    navigate("/report");
  };

  return (
    <div className="container mt-4">
      <h2>Food Intake (grams)</h2>

      <input className="form-control mb-2"
        name="rice" placeholder="Rice (g)"
        onChange={handleChange} />

      <input className="form-control mb-2"
        name="egg" placeholder="Egg (g)"
        onChange={handleChange} />

      <button className="btn btn-primary" onClick={handleSubmit}>
        Generate Report
      </button>
    </div>
  );
}

export default Food;
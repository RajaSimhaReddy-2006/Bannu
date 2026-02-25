import React from "react";

function Report() {

  const food = JSON.parse(localStorage.getItem("food"));

  const calories =
    (food.rice * 1.3) +
    (food.egg * 1.5);

  return (
    <div className="container mt-4">
      <h2>Nutrition Report</h2>

      <p>Total Calories: {calories}</p>

      {calories < 2000 ?
        <p className="text-danger">Calorie Deficit Detected</p> :
        <p className="text-success">Balanced Diet</p>
      }
    </div>
  );
}

export default Report;
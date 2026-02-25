import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [step, setStep] = useState(1);

  const [user, setUser] = useState({
    age: "",
    weight: "",
    height: ""
  });

  const [food, setFood] = useState({
    rice: "",
    egg: "",
    milk: ""
  });

  const handleUserChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleFoodChange = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value });
  };

  const calculateCalories = () => {
    const riceCal = food.rice * 1.3 || 0;
    const eggCal = food.egg * 1.5 || 0;
    const milkCal = food.milk * 0.6 || 0;
    return riceCal + eggCal + milkCal;
  };

  const calories = calculateCalories();

  return (
    <div className="container mt-5">

      {/* STEP 1 - HOME */}
      {step === 1 && (
        <div className="text-center">
          <h1>🥗 Diet Balancing System</h1>
          <p>Track your nutrition and detect deficits</p>
          <button
            className="btn btn-primary mt-3"
            onClick={() => setStep(2)}
          >
            Get Started
          </button>
        </div>
      )}

      {/* STEP 2 - USER PROFILE */}
      {step === 2 && (
        <div>
          <h2>User Profile</h2>

          <input
            className="form-control mb-2"
            name="age"
            placeholder="Age"
            onChange={handleUserChange}
          />

          <input
            className="form-control mb-2"
            name="weight"
            placeholder="Weight (kg)"
            onChange={handleUserChange}
          />

          <input
            className="form-control mb-2"
            name="height"
            placeholder="Height (cm)"
            onChange={handleUserChange}
          />

          <button
            className="btn btn-success"
            onClick={() => setStep(3)}
          >
            Next
          </button>
        </div>
      )}

      {/* STEP 3 - FOOD INTAKE */}
      {step === 3 && (
        <div>
          <h2>Food Intake (grams/ml)</h2>

          <input
            className="form-control mb-2"
            name="rice"
            placeholder="Rice (g)"
            onChange={handleFoodChange}
          />

          <input
            className="form-control mb-2"
            name="egg"
            placeholder="Egg (g)"
            onChange={handleFoodChange}
          />

          <input
            className="form-control mb-2"
            name="milk"
            placeholder="Milk (ml)"
            onChange={handleFoodChange}
          />

          <button
            className="btn btn-primary"
            onClick={() => setStep(4)}
          >
            Generate Report
          </button>
        </div>
      )}

      {/* STEP 4 - REPORT */}
      {step === 4 && (
        <div>
          <h2>📊 Nutrition Report</h2>

          <p><strong>Total Calories:</strong> {calories.toFixed(2)} kcal</p>

          {calories < 2000 ? (
            <div className="alert alert-danger">
              ⚠ Calorie Deficit Detected!
              <br />
              Suggested: Add more protein or healthy carbs.
            </div>
          ) : (
            <div className="alert alert-success">
              ✅ Your calorie intake is Balanced!
            </div>
          )}

          <button
            className="btn btn-secondary mt-3"
            onClick={() => setStep(1)}
          >
            Restart
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
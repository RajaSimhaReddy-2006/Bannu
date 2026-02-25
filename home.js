import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1>Diet Balancing System</h1>
      <Link to="/profile" className="btn btn-primary mt-3">
        Start
      </Link>
    </div>
  );
}

export default Home;
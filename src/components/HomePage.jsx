import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => (
  <div className="p-5 mb-4 bg-body-tertiary rounded-3">
    <h1>Madhur</h1>
    <p>React, Flux, and React Router for ultra-responsive web apps.</p>
    <Link to="about" className="btn btn-primary">
      About
      </Link>
  </div>
)

export default HomePage;

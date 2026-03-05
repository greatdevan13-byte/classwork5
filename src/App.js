import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Student from "./Student";

function App() {
  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">Student Portal</h1>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student/:name" element={<Student />} />
      </Routes>

    </div>
  );
}

export default App;
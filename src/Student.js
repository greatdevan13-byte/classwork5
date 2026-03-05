import React from "react";
import { useParams } from "react-router-dom";

function Student() {

  const { name } = useParams();

  return (
    <div className="card text-center p-5 shadow">

      <h2 className="text-success">
        Welcome, {name}!
      </h2>

      <p className="mt-3">
        This is your student dashboard.
      </p>

      <a href="/" className="btn btn-secondary mt-3">
        Back to Home
      </a>

    </div>
  );
}

export default Student;
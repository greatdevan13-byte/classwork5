import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const students = ["Alexa", "John", "Riya", "Raj"];

  function goToRiya() {
    navigate("/student/Riya");
  }

  return (
    <div className="card p-4 shadow">

      <h3 className="mb-3">Student List</h3>

      <ul className="list-group mb-4">

        {students.map((name) => (
          <li className="list-group-item text-center" key={name}>
            <a
              href={"/student/" + name}
              className="text-decoration-none fw-bold"
            >
              {name}
            </a>
          </li>
        ))}

      </ul>

      <button className="btn btn-primary" onClick={goToRiya}>
        Go to Default Student (Riya)
      </button>

    </div>
  );
}

export default Home;
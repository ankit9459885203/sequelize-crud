import React, { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

const EmployeeList = () => {

  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(false);



  const fetchEmployees = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "http://localhost:3000/employees/all"
      );

      setEmployees(response.data.data || []);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchEmployees();

  }, []);




  return (

    <div className="container">

      <div className="top-bar">

        <h1>Employee Management</h1>


        <button
          onClick={() => navigate("/addEmployee")}
        >
          Add Employee
        </button>

      </div>



      {loading ? (

        <p>Loading...</p>

      ) : employees.length > 0 ? (

        employees.map((employee) => (

          <div className="employee-card" key={employee.id}>

            <h3>{employee.name}</h3>

            <p>Email: {employee.email}</p>

            <p>Department: {employee.department}</p>

            <p>Role: {employee.role}</p>



            <button
              onClick={() =>
                navigate(`/editEmployee/${employee.id}`)
              }
            >
              Edit
            </button>



            <button
              onClick={() =>
                navigate(`/deleteEmployee/${employee.id}`)
              }
            >
              Delete
            </button>

          </div>

        ))

      ) : (

        <p>No employees found</p>

      )}

    </div>

  );

};

export default EmployeeList;
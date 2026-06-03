import React, { useEffect, useState } from "react";

import axios from "axios";

import {
  useNavigate,
  useParams
} from "react-router-dom";

const EditEmployee = () => {

  const navigate = useNavigate();

  const { id } = useParams();



  const [formData, setFormData] = useState({

    name: "",
    email: "",
    department: "",
    role: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };


  const fetchEmployee = async () => {

    try {

      const response = await axios.get(
        "http://localhost:3000/employees/all"
      );



      const employee = response.data.data.find(

        (item) => item.id === Number(id)

      );



      if (employee) {

        setFormData({

          name: employee.name,
          email: employee.email,
          department: employee.department,
          role: employee.role

        });

      }

    } catch (error) {

      console.log(error);

    }

  };




  useEffect(() => {

    fetchEmployee();

  }, []);


  const handleSubmit = async (e) => {

    e.preventDefault();



    const {
      name,
      email,
      department,
      role
    } = formData;



  
    if (!name || !email || !department || !role) {

      alert("All fields are required");

      return;

    }



    try {

      await axios.put(

        `http://localhost:3000/employees/update/${id}`,

        formData

      );



      alert("Employee updated successfully");



      navigate("/Employee");

    } catch (error) {

      alert(error.response?.data?.message || "Update failed");

    }

  };




  return (

    <div className="container">

      <h1>Update Employee</h1>



      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />


        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />


        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={formData.department}
          onChange={handleChange}
        />


        <input
          type="text"
          name="role"
          placeholder="Enter Role"
          value={formData.role}
          onChange={handleChange}
        />


        <button type="submit">

          Update Employee

        </button>

      </form>

    </div>

  );

};

export default EditEmployee;
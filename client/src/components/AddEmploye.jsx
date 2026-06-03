import React, { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

const AddEmployee = () => {

    const navigate = useNavigate();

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

            await axios.post(

                "http://localhost:3000/employees/add",

                formData

            );



            alert("Employee added successfully");



            navigate("/Employee");

        } catch (error) {

            alert(error.response?.data?.message || "Something went wrong");

        }

    };




    return (

        <div className="container">

            <h1>Add Employee</h1>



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

                    Add Employee

                </button>

            </form>

        </div>

    );

};

export default AddEmployee;
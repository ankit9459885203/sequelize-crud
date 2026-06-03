import React, { useEffect, useRef } from "react";

import axios from "axios";

import {
  useNavigate,
  useParams
} from "react-router-dom";

const DeleteEmployee = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const hasExecuted = useRef(false);




  const deleteEmployee = async () => {

    try {

      await axios.delete(

        `http://localhost:3000/employees/delete/${id}`

      );



      alert("Employee deleted successfully");



      navigate("/Employee");

    } catch (error) {

      alert(error.response?.data?.message || "Delete failed");

    }

  };




  useEffect(() => {

    if (hasExecuted.current) return;

    hasExecuted.current = true;



    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );



    if (confirmDelete) {

      deleteEmployee();

    } else {

      navigate("/Employee");

    }

  }, [id, navigate]);




  return (

    <div className="container">

      <h1>Deleting Employee...</h1>

    </div>

  );

};

export default DeleteEmployee;
import React from "react";
import "./App.css";

import {
  BrowserRouter as Router,Routes,Route} from "react-router-dom";

import EmployeeList from "./components/EmployeeList";
import AddEmploye from "./components/AddEmploye";
import DeleteEmployee from "./components/DeleteEmployee";
import EditEmployee from "./components/EditEmployee";

function App() {

  return (

    <Router>

      <Routes>

        <Route path="employee"  element={<EmployeeList />}
        />

        <Route path="/addEmployee" element={<AddEmploye />}
/>

         <Route path="/deleteEmployee/:id" element={<DeleteEmployee />}
/>


         <Route path="/editEmployee/:id" element={<EditEmployee />}
/>


      </Routes>

    </Router>

  );

}

export default App;
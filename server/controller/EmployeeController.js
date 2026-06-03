const db = require("../models");

const Employee = db.Employee;

exports.getEmployees = async (req, res) => {

  try {

    const employees = await Employee.findAll({

      order: [["id", "DESC"]]


    });


    if (!employees || employees.length === 0) {

      return res.status(404).json({
        success: false,
        message: "No employees found in database"
      });

    }


    return res.status(200).json({
      success: true,
      message: "Employees fetched successfully",
      data: employees
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};





exports.addEmployee = async (req, res) => {

  try {

    const {
      name,
      email,
      department,
      role
    } = req.body;



   
    if (!name || !email || !department || !role) {

      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });

    }



    const existingEmployee = await Employee.findOne({
      where: { email }
    });

    if (existingEmployee) {

      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });

    }

    const employee = await Employee.create({
      name,
      email,
      department,
      role
    });



    return res.status(201).json({
      success: true,
      message: "Employee added successfully",
      data: employee
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


exports.updateEmployee = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      name,
      email,
      department,
      role
    } = req.body;



    const employee = await Employee.findByPk(id);

    if (!employee) {

      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });

    }

    await employee.update({
      name,
      email,
      department,
      role
    });



    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


exports.deleteEmployee = async (req, res) => {

  try {

    const { id } = req.params;

    const employee = await Employee.findByPk(id);

    if (!employee) {

      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });

    }



    await employee.destroy();



    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully"
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
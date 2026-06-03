const express = require("express");

const router = express.Router();

const employeeController = require("../controller/EmployeeController");

router.get("/all", employeeController.getEmployees);

router.post("/add", employeeController.addEmployee);

router.put("/update/:id", employeeController.updateEmployee);

router.delete("/delete/:id", employeeController.deleteEmployee);

module.exports = router;``
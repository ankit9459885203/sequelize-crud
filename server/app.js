

const express = require('express');
const cors = require('cors');
const authRoutes = require("./routes/EmployeeRoutes.js");


const fileUpload = require("express-fileupload");
const app = express();

//Middleware
app.use(express.json());     // parses API JSON bodies. given by client in req.body
app.use(express.urlencoded({ extended: true })); //parses HTML coming from front end
// app.use(fileUpload({ useTempFiles: true}));  // file uploader middleware
// // app.use("/images", express.static("public/images")); // middleware to access the above uploaded file.
app.use(cors());

// route test 
app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working "
  });
});


 // routes

app.use("/employees", authRoutes);










module.exports = app;
const express = require("express");
const dotenv = require("dotenv").config();
const bodyParser = require('body-parser')
const App = express();
const connectDB = require("./config/db")
const PORT = process.env.PORT;
const taskRoutes = require("./routes/Task Routes");
const cors = require('cors')
const colors = require('colors');
const userRoutes = require("./routes/UserRoutes")
connectDB();

App.use(bodyParser.json())
App.use(cors())
App.use("/Task", taskRoutes);
App.use("/api", userRoutes);
App.get("/get", (req, res) => {
  const people = [
    {
      id: 1,
      firstName: "Larry",
      isAdmin: true,
    },
    {
      id: 2,
      firstName: "Jerry",
      isAdmin: true,
    },
    {
      id: 3,
      firstName: "Harry",
      isAdmin: true,
    },
  ];

  res.status(111).json({ message: "Successful", people });
});
App.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`)
});

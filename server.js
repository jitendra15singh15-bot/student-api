const express = require("express");
const app = express();

const studentRoutes = require("./routes/students");

app.use(express.json()); 

app.use("/students", studentRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
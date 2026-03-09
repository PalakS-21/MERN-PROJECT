const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const rideRoutes = require("./routes/rideRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/rideapp")

// IMPORTANT
app.use("/api", rideRoutes)

app.listen(5000, () => {
console.log("Server running on port 5000")
})
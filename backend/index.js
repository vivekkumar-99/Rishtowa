const express = require("express");
const mongoose = require("mongoose");
const app = express();
require('dotenv').config();
const router = require("./routes/user.routes.js")
const cors = require("cors")

// middleware

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// main Function 

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.URL);
        console.log("DB Connected")
    } catch (error) {
        console.log(error.message)
    }
}

app.use("/api/users", router)


app.listen(process.env.PORT, () => {
    dbConnection()
    console.log("Server Started")
})


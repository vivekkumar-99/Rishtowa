const express = require("express")
const router = express.Router()
const User = require("../model/user.model.js")
const bcrypt = require("bcrypt")

router.get("/", async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        })
    }
});

router.post("/create", async (req, res) => {

    try {
        const { fullName, email, password, gender, confirmPassword, phone, DOB, location, age, education, religion, caste } = req.body;

        if (!fullName || !email || !password || !confirmPassword || !phone || !DOB || !location || !gender ||!age) {
           return res.status(400).json({
                message: "All fields are require"
            })
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // hashing password 

        const hashPassword = await bcrypt.hash("password", 2)

        const newUser = new User({
            fullName,
            email,
            password: hashPassword,
            confirmPassword : hashPassword,
            phone,
            DOB,
            gender,
            religion,
            caste,
            age,
            education,
            location,
        })

        const saveUser = await newUser.save()

        res.status(201).json({
            message: "user created successfully",
            user: saveUser
        })

    } catch (error) {
        res.status(500).json({
            message: "Error created user",
            error: error.message
        })
    }

})

module.exports = router
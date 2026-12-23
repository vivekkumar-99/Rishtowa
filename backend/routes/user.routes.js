const express = require("express")
const router = express.Router()
const User = require("../model/user.model.js")

router.get("/", async(req, res) => {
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

router.post("/create", async(req, res) => {

    try {
        const { fullName, email, password, phone, DOB ,location } = req.body;

        if(!fullName || !email || !password || !phone || !DOB || !location ) {
            res.status(500).json({
                message : "All fields are require"
            })
        }

        const newUser = new User({
            fullName,
            email,
            password,
            phone,
            DOB,
            location
        })

        const saveUser = await newUser.save()

        res.status(201).json({
            message: "user created successfully",
            user: saveUser
        })

    }catch(error){
        res.status(500).json({
            message: "Error created user",
            error: error.message
        })
    }
    
})

module.exports = router
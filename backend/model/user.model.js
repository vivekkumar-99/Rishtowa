const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    phone: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    confirmPassword : {
        type: String,
        require: true
    },
    DOB: {
        type: String,
        require: true
    },
    location: {
        type: String,
        require: true
    },
    education: {
        type: String,
        require: true
    },
    caste: {
        type: String,
        require: true
    },
    religion: {
        type: String,
        require: true
    },
    age: {
        type: String,
        require: true
    },
    gender: {
        type: String,
        require: true
    }
},{timestamps: true})

// authentication 

// userSchema.pre("save", async function() {
//     if(!this.isModified("password")) return

//     this.password = await bcrypt.hash(this.password, 10)
// })

userSchema.methods.isCorrectPassword = async function() {
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = async function() {
    jwt.sign(
        {
             _id: this._id,
            email: this.email,
            fullName: this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn :  process.env.ACCESS_TOKEN_SECRET
        }
    )
}


userSchema.methods.generateRefreshToken = async function() {
    jwt.sign(
        {
             _id: this._id,
          
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn :  process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

const User = mongoose.model("User", userSchema)

module.exports = User

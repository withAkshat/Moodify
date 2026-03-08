const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model.js");
const blackListModel = require("../models/blacklist.model.js");
const redis = require("../config/cache.js");


async function registerUser(req, res) {

    const { username, email, password } = req.body;

    const isAlreadyExist = await userModel.findOne({
     $or:[
        {username},
        {email}
     ]
    })

    if (isAlreadyExist) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id, user: username },
        process.env.JWT_SECRET,
        { expiresIn: "2d" }
    )

    res.status(201).cookie("token", token).json({
        message: "User registerd sucessfully",
        token,
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

async function loginUser(req, res) {
    const { username, email, password } = req.body;
    
     const user = await userModel.findOne({
     $or:[
        {username},
        {email}
     ]
    }).select("+password") 

    if(!user){
        res.status(400).json({
            message: "Invalid Credentials!"
        })
    }

    const isPassValid = await bcrypt.compare(password, user.password)

    if(!isPassValid){
        res.status(400).json({
            message: "Invaild Credentials"
        })
    }

    const token = jwt.sign(
        {id: user._id, user: username},
        process.env.JWT_SECRET,
        {expiresIn: "2d"}
    )

    res.status(200).cookie("token", token).json({
        message: "User Logined Sucessfully",
        token,
        user:{
            id: user._id,
            username:username,
            email:email,
        }
    })

}

async function logoutUser(req, res){
    
    const token = req.cookies.token;
    res.clearCookie("token")

    await redis.set(token, Date.now().toString(),"EX", 60*60) // as in redis the value are stored in string 

    res.status(200).json({
        message: "logout sucessfully!"
    })
}

async function getMe(req, res){

    const user = await userModel.findById(req.user.id)


    res.status(200).json({
        message: "User fetched successfully",
        user
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getMe
}
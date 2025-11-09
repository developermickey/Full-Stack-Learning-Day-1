const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const isAuth = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(401).json({
        message: "All field are required",
        success: false
      });
    }

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(409).json({
        message: "User already exist please login",
        success: false
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      username,
      email,
      password: hashPassword
    });

    return res.status(200).json({
      message: "User Register Successfully",
      success: true
    });
  } catch (error) {
    console.error("Register Error:", error); // ✅ Add this
    return res.status(500).json({
      message: "Server Error",
      success: false
    });
  }
});


router.post("/login", async (req, res) => {
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(401).json({
                message: "All field are required",
                success: false
            })
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(409).json({
                message: "User not exist please register",
                success: false
            })
        }
        const matchPassword = await bcrypt.compare(password, user.password);

        if(!matchPassword){
            return res.status(401).json({
                message: "Incorrect password please try again",
                success: false
            })
        }

        const token = await jwt.sign({userId: user._id}, process.env.JWT_SECRET_KEY, {
            expiresIn: "10d"
        })

        res.cookie("token", token, {
            httpOnly: true
        })

        return res.status(200).json({
            message: "User Login Successfully",
            success: true,
            user: user,
            token: token
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            success: false
        })
    }
})

router.post("/logout", async (req, res) => {
    try {

        res.cookie("token", {
            httpOnly: true
        })

        return res.status(200).json({
            message: "User Logout Successfully",
            success: true,
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            success: false
        })
    }
})

router.get("/getuser", isAuth ,async (req, res) => {
    try {
        const userId = req.iuserId;
        if(userId === "undefined"){
            return res.status(401).json({
            message: "Not authorized token not matched",
            success: false
        })
        }

        const verifedUser = await User.findById(userId).select("-password");
        return res.status(200).json({
            message:"User Profile Loading",
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            success: false
        })
    }
})



module.exports = router;

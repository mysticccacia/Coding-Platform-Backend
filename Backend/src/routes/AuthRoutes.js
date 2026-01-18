const express = require('express');
const authRouter = express.Router();

const verifyUser = require('../middleware/userMiddleware');

const {register , login ,logout, adminRegister, deleteProfile} = require('../controllers/authController');
const isAdmin = require('../middleware/adminMiddleware');
const User = require('../models/user');

// register
authRouter.post('/register',register)

// admin register (protected route)
authRouter.post('/admin/register',isAdmin,adminRegister)

// login
authRouter.post('/login',login)

// logout
authRouter.post('/logout',verifyUser,logout)

//delete user
authRouter.delete('/deleteProfile',verifyUser,deleteProfile);

authRouter.get('/check',verifyUser,(req,res)=>{
    const reply = {
        firstName:req.user.firstName,
        emailId:req.user.emailId,
        _id:req.user._id
    }

    res.status(200).json({
        user:reply,
        message:"user Authenticated"
    })
})


module.exports = authRouter;
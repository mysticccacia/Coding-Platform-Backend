const User = require('../models/user')
const validate = require('../utils/validate')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const redisClient = require('../config/redisClient');  
const Submission = require('../models/submission');


//register for the user
const register = async(req,res)=>{

    try{
        validate(req.body); //custom validation
        const {firstName,lastName, emailId, password} = req.body;

        //Hash Password
        const hashedPassword = await bcrypt.hash(password,10);
        
        
        //create user
        const newUser = await User.create({
            firstName,
            lastName,
            emailId,
            password:hashedPassword,
            role:'user'
        });

        const reply = {
          firstName : newUser.firstName,
          emailId:newUser.emailId,
          _id:newUser._id
        }

        //Generate JWT
        const token = jwt.sign({_id:newUser._id ,emailId:newUser.emailId ,role:newUser.role},process.env.JWT_SECRET,{expiresIn: 60*60});

        //set cookie
        res.cookie('token',token,{httpOnly : true,maxAge : 60*60*1000, samesite:'lax'})
        res.status(201).json({
          user:reply,
          message:"User registered Successfully"
        })
    }
    catch(err){
        res.status(400).json({Error :err.message});
    }
}

//admin register
const adminRegister = async (req, res) => {
  try {
    validate(req.body); // custom validation

    const { firstName,lastName, emailId, password,adminCode} = req.body;
    let role = '';
    const hashedPassword = await bcrypt.hash(password, 10);
    if (adminCode === process.env.ADMIN_SECRET_CODE) {
      role = 'admin';
    } else {
       throw new Error("Invalid Credentials"); 
    }
    // Force role as admin (you can also allow setting role manually if needed)
    const newAdmin = await User.create({
      firstName,
      lastName,
      emailId,
      password: hashedPassword,
      role: role
    });

    const reply = {
          firstName : newAdmin.firstName,
          emailId:newAdmin.emailId,
          _id:newAdmin._id
        }

    const token = jwt.sign(
      { _id: newAdmin._id, emailId: newAdmin.emailId, role: newAdmin.role },
      process.env.JWT_SECRET,
      { expiresIn: 60 * 60 }
    );

    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
      sameSite: 'lax'
    });

    res.status(201).json({
          user:reply,
          message:"Admin registered Successfully"
        })
  } catch (err) {
    console.error("Registration Error:", err); // <-- Add this
    res.status(400).json({ Error: err.message });
}
};

//login for both user and admin
const login = async(req,res)=>{
    try{
        const {emailId,password} = req.body;

        if(!emailId){
            throw new Error("Invalid Credentials");
        }
        if(!password){
            throw new Error("Invalid credentials")
        }

        const user =await User.findOne({emailId});
        const match = await bcrypt.compare(password,user.password); 
        if(!match){
            throw new Error("invalid Credentials")
        }

        const reply = {
          firstName : user.firstName,
          emailId:user.emailId,
          _id:user._id
        }
        const token = jwt.sign({_id:user._id ,emailId:user.emailId,role: user.role},process.env.JWT_SECRET,{expiresIn: 60*60});
        res.cookie('token',token,{maxAge : 60*60*1000})
        res.status(200).json({
          user:reply,
          message:"Login Successfully"
        });
    }
    catch(err){
        res.status(400).send("Error", + err);
    }
}

//logout for both
const logout =async (req, res) => {
  const token = req.cookies.token;

  if (!token) return res.status(400).json({ error: "No token found" });

  try {
    // decode token to get its expiry
    const decoded = jwt.decode(token);
    const expiry = decoded.exp; // in seconds

    // blacklist the token in Redis
    await redisClient.setEx(`blacklist:${token}`, expiry - Math.floor(Date.now() / 1000), 'true');

    // clear cookie
    res.clearCookie('token');
    res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ error: "Logout failed" });
  }
};

//delete profile
const deleteProfile = async (req,res)=>{
    try {
    const userId = req.user._id;

    //delete from the user DB
     await User.findByIdAndDelete(userId);

    //delete from the submission DB;
    await Submission.deleteMany({userId});

    res.status(200).send("Deleted Successfully");

    } catch (err) {
        res.status(500).json({ error: err});
    }
}





module.exports = {
  register,
  login,
  logout,
  adminRegister,
  deleteProfile
};
import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/userModel.js";
import bcrypt from 'bcryptjs'
 

 
//signuup
export const signUp = async (req, res)=>{
    const {email, fullname, password} = req.body;
    try {
      if(!email || !fullname){
        return res.status(400).json({message: "All fields are required"});
      }
      if(password.length<6){
        return res.status(400).json({message: "Password must be at least 6 characters"});
      } 

      const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      email,
      fullname,
      password: hashedPassword,
    });

    if(newUser){
      //jwtoken generation
      generateToken(newUser._id, res);
      await newUser.save();
      return res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        email: newUser.email,
        fullname: newUser.fullname,
        profilePic:newUser.profilePic
      },
    });
       
    } else {
      return res.status(400).json({ message: 'Failed to create new user' });
    }

    
    } catch (error) {
      console.log(error);
      
    }
}

//login
export const logIn = async (req, res)=>{
  const {email, password} = req.body;
  try {
    const user = await User.findOne({email});
    if(!user) {
      return res.status(400).json({message: 'Invalid credentials'});
    }
    const isValidPassword = await bcrypt.compare(password, user.password);
    if(!isValidPassword){
      return res.status(400).json({message: 'Invalid credentials'});
      }
      // Generate JWT token
      generateToken(user._id, res);
      return res.status(200).json({
        message: 'User logged in successfully',
        user: {
          id: user._id,
          email: user.email,
          fullname: user.fullname,
          profilePic:user.profilePic
          }
          });
          
  } catch (error) {
    console.log(error)
  }
}

//logOut
export const logOut = (req, res)=>{
  try {
    res.cookie('jwt',"", {maxAge:0})
    return res.status(200).json({message: 'User logged out successfully'});
  } catch (error) {
    console.log(error);
  }
}

//updateProfile
export const updateProfile = async (req, res)=>{
  try {
    const {profilePic} = req.body;
    const userId = req.user._id;
    if (!profilePic) {
      return res.status(200).json({message: 'profilepic is required'});
    }
    const uploadResponse = await cloudinary.uploader.upload(profilePic)
    const updatedUser = await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url}, {new:true});

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log(error);
  }
}

//checkAuth
export const checkAuth = async (req, res)=>{
  try {
    res.status(200).json(req.user);
  } catch (error) {
    console.log(error);
    
  }
}

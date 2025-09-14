
import jwt from "jsonwebtoken";
import validator from "validator";
import bcrypt from "bcrypt";
import getDataUrl from "../utils/urlGenerator.js";
import cloudinary from 'cloudinary';
import { petOrder } from "../Models/petModel.js";
import caretakerModel from "../Models/caretakerModel.js";


const createWebToken = (user, res) => {
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );

  res.cookie("token", token, {
    maxAge: 1 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "strict",
  });
};


const loginCaretaker = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await caretakerModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Wrong password or email" });
    }

    createWebToken(user, res);
    res.json({ success: true, user, message: "Logged In" });
  } catch (error) {
    console.log("Error in userController login : ", error);
    res.json({ success: false, message: "Error" });
  }
};


const registerCaretaker = async (req, res) => {
  const { name, mobile, address, email, password } = req.body;

  try {
    //checking user already exists or not
    const exists = await caretakerModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    //validing email and strong password
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please Enter valid email" });
    }

    if (password.length < 6) {
      return res.json({
        success: false,
        message: "Please Enter strong password",
      });
    }

    //hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new caretakerModel({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    createWebToken(user, res);
    res.json({ success: true, user, message: "Registered Successfully" });
  
  } catch (error) {
    console.log("userController registerUser error: ", error);
    res.json({ success: false, message: "Error" });
  }
};


const logoutCaretaker = async (req, res) => {
  try {
    res.cookie("token", "", { maxAge: 0 });
    res.json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in Logout :", error);
    res.json({ message: false, message: "Error" });
  }
};


const myProfile = async (req, res) => {
  try {
    const id = req.user._id;
    const user = await caretakerModel.findById(id);
    res.json({ success: true, user });
  } catch (error) {
    res.json({ success: false, message: "Error" });
    console.log("Error in myProfile", error);
  }
};




export { loginCaretaker, registerCaretaker, logoutCaretaker, myProfile};

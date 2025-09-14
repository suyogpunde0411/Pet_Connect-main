import userModel from "../Models/userModel.js";
import jwt from "jsonwebtoken";
import validator from "validator";
import bcrypt from "bcrypt";
import getDataUrl from "../utils/urlGenerator.js";
import cloudinary from 'cloudinary';
import { petOrder } from "../Models/petModel.js";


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


const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });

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


const registerUser = async (req, res) => {
  const { name, mobile, address, email, password } = req.body;

  try {
    //checking user already exists or not
    const exists = await userModel.findOne({ email });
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

    const newUser = new userModel({
      name: name,
      email: email,
      mobile: mobile,
      address: address,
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


const logoutUser = async (req, res) => {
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
    const user = await userModel.findById(id);
    res.json({ success: true, user });
  } catch (error) {
    res.json({ success: false, message: "Error" });
    console.log("Error in myProfile", error);
  }
};


const sellPet = async (req, res) => {
  try {
    const { category, type, breed, age, description, price } = req.body;
    
    const file = req.file;
    if (!file) {
      return res.json({ success: false, message: "No file uploaded" });
    }

    const fileUrl = getDataUrl(file);
    
    const cloud = await cloudinary.uploader.upload(fileUrl.content, {
      folder: "pets",
      resource_type: "image",
    });

    const petData = {
      category,
      type,
      breed,
      age,
      description,
      price,
      image: {
        id: cloud.public_id,
        url: cloud.secure_url,
      },
      owner: req.user._id,
    };

    const newPet = await petOrder.create(petData);

    res.status(201).json({
      message: "Product Added",
      product: newPet,
    });

  } catch (error) {
    console.log("Error in sellPet:", error);
    res.status(500).json({ success: false, message: "Error" });
  }
};


const buyPetList = async(req,res) => {
  try {
      const petContent = await petOrder.find({ isVerified:true, isApproved:true, soldBool:false }).populate("owner", "name email");
      console.log(petContent);
      res.json({success:true,message:"Data fetched successfully",petContent})
  } catch (error) {
      console.log("Error in buyPetList ",error);
      res.json({success:false, message:"Error"})
  }
}


const petInfo = async (req, res) => {
  try {
    const { id } = req.query;
    
    if (!id) {
      return res.json({ success: false, message: "Id is required" });
    }

    const petDetails = await petOrder.findById(id).populate("owner", "name email mobile address");

    if (!petDetails) {
      return res.json({ success: false, message: "Pet Not Found" });
    }

    res.json({ success: true, message: "Data fetched successfully", petDetails });
  } catch (error) {
    console.error("Error in petInfo:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


const userAllInfo = async(req,res) =>{
  try {
    const id = req.user._id;
  
    if(!id){
      return res.json({success:false, message:"Id not found"});
    }

    const user = await userModel.findById( id );

    if(!user){
      return res.json({success:false, message:"User not Found"});
    }
    
    const myPetDetails = await petOrder.find({ owner:id });
    
    if(!myPetDetails){
      return res.json({success:false, message:"Pets not Found"});
    }
    
    const buyPetDetails = await petOrder.find({ soldBool:true, buyer:id });
    
    if(!buyPetDetails){
      return res.json({success:false, message:"Pets not Found"});
    }
  
    res.json({success:true, user, myPetDetails, buyPetDetails, message:"Data feted successfully"});
  
  } catch (error) {
    console.log("Error in userPetInfo : ",error);
    res.json({ success:false, message:"Error"});
  }

}


const bookPet = async(req,res) => {
  try {
    const petId = req.body.petId;
    const userId = req.user._id;
  
    console.log(petId,userId);
  
    if(!userId || !petId){
      return res.json({success:false, message:"userId or petId not found"});
    }
  
    const pet = await petOrder.findById(petId);
  
    if(!pet){
      return res.json({ success:false, message:"Pet not found"});
    }

    if(userId.toString() === pet.owner.toString()){
      return res.json({success:false, message:"Owner and buyer are same"});
    }
  
    pet.soldBool = true;
    pet.buyer = userId;

    await pet.save();
  
    res.json({success:true, message:"Pet successfully Booked"})
    
  } catch (error) {
    console.log("Error in bookPet: ",error);
    res.json({success:false, message:"Internal server error"});
  }
}

const deletePet = async(req,res) => {
  try {
    const petId = req.body.id;
  
    if(!petId){
      return res.json({success:false, message:"Id not found"});
    }
  
    const deletedPet = await petOrder.findByIdAndDelete(petId);
  
    if(!deletedPet){
      return res.json({success:false, message:"Pet Not found"});
    }

    if (deletedPet.image?.id) {
      await cloudinary.uploader.destroy(deletedPet.image.id);
    }
  
    res.json({success:true, message:"Pet data deleted successfully"});
    
  } catch (error) {
    console.log("Error in deletePet :",error);
    res.json({success:false, message:"Internal server error"});
  }

}


const updateUser = async(req,res) => {
  try{
    const {email,name,mobile} = req.body;
    
    const user = await userModel.findOne({email});
    if(!user){
      return res.json({ success:false, message:"No user with this email" })
    }
    
    user.name =name;
    user.mobile = mobile;
    
    await user.save();
    res.json({ success:true, message:"ser updated successfully"});

  }catch(error){
    console.log("Error in update user ", error)
    res.status(400).json({
      message:"Error"
    })
  }
}


const updateAddress = async(req,res) =>{
  try {
    const {address} = req.body;

    const userId = req.user._id;

    if(!userId){
      return res.json({ success:false, message:"User Id not found"});
    }

    const user = await userModel.findById(userId);

    if(!user){
      return res.json({ success:false, message:"User not found"});
    }

    user.address = address;

    await user.save();

    res.json({ success:true, message:"Address updated successfully"});
  } catch (error) {
    console.log("Error in updateAddress :",error);
    res.json({ success:FontFaceSetLoadEvent, message:"Internal server Error"});
  }
}


export { loginUser, registerUser, logoutUser, myProfile, sellPet, buyPetList, petInfo, userAllInfo, bookPet, deletePet, updateUser, updateAddress};

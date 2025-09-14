import express from "express";
import { bookPet, buyPetList, loginUser, logoutUser, myProfile, petInfo, registerUser, sellPet, userAllInfo, deletePet, updateUser, updateAddress} from "../Controllers/userController.js";
import isAuth from "../Middlewares/isAuth.js";
import uploadFile from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.post("/login", loginUser);
userRouter.post("/signup", registerUser);
userRouter.get("/myinfo", isAuth, myProfile);
userRouter.get("/logout", isAuth, logoutUser);
userRouter.post("/sell-pet",isAuth,uploadFile,sellPet);
userRouter.get("/buy-pet", isAuth, buyPetList);
userRouter.get("/pet-info", isAuth, petInfo);
userRouter.get("/user-profile", isAuth, userAllInfo);
userRouter.post("/book-pet", isAuth, bookPet);
userRouter.delete("/delete-pet", isAuth, deletePet);
userRouter.put("/update", isAuth, updateUser)
userRouter.put("/update-address", isAuth, updateAddress);

export default userRouter;

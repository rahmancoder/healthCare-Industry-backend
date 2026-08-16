import { Router } from "express";
import { authController } from "./auth.controller";

const authRouter = Router();

authRouter.post("/register", authController.register);
authRouter.post("/otp", authController.validateOtp);

export default authRouter;

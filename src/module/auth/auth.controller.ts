import { type Request, type Response } from "express";
import { generateOtp, otpService } from "./otp.service";

const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) throw new Error("Email and Password required!");

  try {
    // Check is user Exist on database

    // If not Exist then create user

    // Send otp to user email
    const otp = await generateOtp(email);
    console.log(otp);

    return res.status(201).send({
      message: "User Created",
      data: "check your email, and verify otp",
    });
  } catch (error) {}
};

const validateOtp = async (req: Request, res: Response) => {
  const { email, otp } = req.body;

  if (!email || !otp) throw new Error("Email and OTP required!");

  try {
    // If otp is valid then update user status to verified
    otpService.validateOtp(email, otp);

    return res.status(201).send({
      message: "Email verification successful",
      data: "",
    });
  } catch (error) {}
};

export const authController = {
  register,
  validateOtp,
};

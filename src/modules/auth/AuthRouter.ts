import { Router, type Request, type Response } from "express";
import router from "../../router";
import AuthController from "./AuthController";

const authRouter = Router();

const authCtrl = new AuthController();

authRouter.post("/register", authCtrl.registerUser);

authRouter.post("/account-verify", authCtrl.verifyAccountForRegistration);

authRouter.post(
  "/resend-activation-code",
  authCtrl.resendAccountVerificationToken,
);

authRouter.post("/login", authCtrl.loginUser);

authRouter.post("/me", authCtrl.getLoggedInUserProfile);

authRouter.get("/change-password", (req, res) => {});

authRouter.post("/logout", (req, res) => {});

authRouter.post("/verify-forget-code", (req, res) => {});

authRouter.post("/resend-forget-code", (req, res) => {});

authRouter.post("/reset-password", (req, res) => {});

export default authRouter;

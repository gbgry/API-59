import { Router, type Request, type Response } from "express";
import router from "../../router";

const authRouter = Router();


const registerUser = (req: Request, res: Response) => {
  res.json({
    data: {
      user: "detail info",
    },
    message: "Login Sucess",
    meta: null,
  });
};

const verifyAccountForRegistration = (req: Request, res: Response) => {};

const resendAccountVerificationToken = (req: Request, res: Response) => {};

const loginUser = (req: Request, res: Response) => {
  //TODO: logic
  res.json({
    data: { accessToken: "", refreshToken: "" },
    message: "Login Success",
    meta: null,
  });
};

const getLoggedInUserProfile = (req: Request, res: Response) => {
  res.json({
    data: "User Detail",
    message: "Login Success",
    meta: null,
  });
};

authRouter.post("/register", registerUser);

authRouter.post("/account-verify", verifyAccountForRegistration);

authRouter.post("/resend-activation-code", resendAccountVerificationToken);

authRouter.post("/login", loginUser);

authRouter.post("/me", getLoggedInUserProfile);

authRouter.get("/change-password", (req, res) => {});

authRouter.post("/logout", (req, res) => {});

authRouter.post("/verify-forget-code", (req, res) => {});

authRouter.post("/resend-forget-code", (req, res) => {});

authRouter.post("/reset-password", (req, res) => {});

export default authRouter;

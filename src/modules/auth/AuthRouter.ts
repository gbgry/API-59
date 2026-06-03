import { Router, type Request, type Response } from "express";
import router from "../../router";

const authRouter = Router();

class AuthController {
 registerUser = (req: Request, res: Response) => {
  res.json({
    data: {
      user: "detail info",
    },
    message: "Login Sucess",
    meta: null,
  });
};

 verifyAccountForRegistration = (req: Request, res: Response) => {};

 resendAccountVerificationToken = (req: Request, res: Response) => {};

 loginUser = (req: Request, res: Response) => {
  //TODO: logic
  res.json({
    data: { accessToken: "", refreshToken: "" },
    message: "Login Success",
    meta: null,
  });
};

 getLoggedInUserProfile = (req: Request, res: Response) => {
  res.json({
    data: "User Detail",
    message: "Login Success",
    meta: null,
  });
};
}

const authCtrl = new AuthController();


authRouter.post("/register", authCtrl.registerUser);

authRouter.post("/account-verify", authCtrl.verifyAccountForRegistration);

authRouter.post("/resend-activation-code", authCtrl.resendAccountVerificationToken);

authRouter.post("/login", authCtrl.loginUser);

authRouter.post("/me", authCtrl.getLoggedInUserProfile);

authRouter.get("/change-password", (req, res) => {});

authRouter.post("/logout", (req, res) => {});

authRouter.post("/verify-forget-code", (req, res) => {});

authRouter.post("/resend-forget-code", (req, res) => {});

authRouter.post("/reset-password", (req, res) => {});

export default authRouter;

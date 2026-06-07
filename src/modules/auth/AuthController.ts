import { Request, Response } from "express";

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


export default AuthController
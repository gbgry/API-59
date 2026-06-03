import { Router } from "express";
import app from "../app";

const router = Router();

// routing
router.get("/", (req, res) => {
  res.json({
    data: "Health Ok",
    message: "Success",
    meta: "null",
  });
});

// get method => /auth/me
// post method => /auth/register

router.post("/auth/register", (req, res) => {
  res.json({
    data: { user: "detail info" },
    message: "Login Success",
    meta: null,
  });
});

router.post("/auth/me", (req, res) => {
  res.json({
    data: "User Detail",
    message: "Login Success",
    meta: null,
  });
});

router.post("/auth/login", (req, res) => {
  //TODO: logic
  res.json({
    data: { accessToken: "", refreshToken: "" },
    message: "Login Success",
    meta: null,
  });
});


export default router;
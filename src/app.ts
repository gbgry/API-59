import express, { type Application } from "express";
import { access } from "fs";

const app: Application = express();

// routing
app.get("/", (req, res) => {
  res.json({
    data: "Health Ok",
    message: "Success",
    meta: "null",
  });
});

// get method => /auth/me
// post method => /auth/register

app.post("/auth/register", (req, res) => {
  res.json({
    data: { user: "detail info" },
    message: "Login Success",
    meta: null,
  });
});

app.post("/auth/me", (req, res) => {
  res.json({
    data: "User Detail",
    message: "Login Success",
    meta: null,
  });
});

app.post("/auth/login", (req, res) => {
  //TODO: logic
  res.json({
    data: { accessToken: "", refreshToken: "" },
    message: "Login Success",
    meta: null,
  });
});

export default app;

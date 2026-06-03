import { Router } from "express";
import app from "../app";
import authRouter from "../modules/auth/AuthRouter";

const router = Router();

// routing
router.get("/", (req, res) => {
  res.json({
    data: "Health Ok",
    message: "Success",
    meta: "null",
  });
});

//Auth Router
router.use('/auth',authRouter);

// get method => /auth/me
// post method => /auth/register

//auth ,category, product, order, transaction,blog,pages,


export default router;

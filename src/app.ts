import express, { type Application } from "express";
import { access } from "fs";
import router from "./router";

const app: Application = express();

app.use(router);

export default app;

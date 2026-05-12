import { Router } from "express";
const userRouter = Router();

/** import all controllers */
import * as controller from "../controllers/userController.js";
import { authenticateToken } from "../middleware/auth.js";

export default userRouter;

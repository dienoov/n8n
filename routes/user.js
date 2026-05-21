import { Router } from "express";
const userRouter = Router();

/** import all controllers */
import * as controller from "../controllers/userController.js";
import { authenticateToken } from "../middleware/auth.js";

/**
 * @swagger
 * /user/register:
 *   post:
 *     summary: Register a new user
 *     description: Create a new user account with email and password or social IDs.
 *     tags:
 *       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               social_ids:
 *                 type: string
 *               fullname:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error or user already exists
 *       500:
 *         description: Internal server error
 */
userRouter.route("/register").post(controller.registerData);

export default userRouter;
import { PrismaClient } from "@prisma/client";
import { sendErrorResponse, sendSuccessResponse } from "../helpers/helpers.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export async function registerData(req, res) {
  try {
    const { email, type, social_ids, fullname, phone, password } = req.body;

    // Validate required
    if (!email || (!password && !social_ids)) {
      return sendErrorResponse(
        res,
        400,
        "email with password or social_ids are required",
      );
    }

    let field = null;
    const data = {};
    if (email) data.email = email;
    if (fullname) data.fullname = fullname;
    if (phone) data.phone = phone;
    if (password) data.password = await bcrypt.hash(password, 10);

    // Check if user exists first
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser)
      return sendErrorResponse(res, 400, "The user is already registered");

    // Create new user
    data.status = 2; // active by default
    const newUser = await prisma.user.create({
      data,
      select: {
        id: true,
        email: true,
        fullname: true,
        phone: true,
        created_at: true,
        updated_at: true,
        status: true,
      },
    });

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: "User" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
    newUser.token = token;

    return sendSuccessResponse(res, 201, newUser);
  } catch (error) {
    return sendErrorResponse(
      res,
      500,
      error.message || "Failed to register user",
    );
  }
}

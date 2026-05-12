import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { PrismaClient } from "@prisma/client"
import { sendErrorResponse, sendSuccessResponse } from "../helpers/helpers.js"

const prisma = new PrismaClient()

export async function loginVerify(req, res, next) {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return sendErrorResponse(res, 400, "Username and password are required")
    }

    // Default user (from .env)
    if (
      username === process.env.DEFAULT_USER &&
      password === process.env.DEFAULT_PASS
    ) {
      // Generate JWT
      const token = jwt.sign(
        { username, role: "API" },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      )

      res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // only secure in prod
        sameSite: "strict",
        maxAge: 2 * 60 * 60 * 1000, // 2h
      })

      return sendSuccessResponse(res, 201, { token })

    } else {
      // Check Admin table
      const admin = await prisma.admin.findUnique({ where: { username } })
      if (!admin) {
        return sendErrorResponse(res, 400, "Invalid credentials")
      }

      const valid = await bcrypt.compare(password, admin.password)
      if (!valid) {
        return sendErrorResponse(res, 400, "Invalid credentials")
      }

      // Generate JWT
      const token = jwt.sign(
        { username: admin.username, role: "API" },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      )

      res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // only secure in prod
        sameSite: "strict",
        maxAge: 2 * 60 * 60 * 1000, // 2h
      })

      return sendSuccessResponse(res, 201, { token })
    }

  } catch (error) {
    console.error("Login Error:", error)
    return sendErrorResponse(res, 500, "Authentication Error")
  }
}
